"""Minimal stdio client for the DaVinci Resolve MCP server (ResolveMCP ships inside DaVinci Resolve 21). Usage: python mcp.py TOOL '{json args}' or import call()."""
import json, subprocess, sys, select, time
BIN = '/Applications/DaVinci Resolve/DaVinci Resolve.app/Contents/Applications/ResolveMCP'


class Client:
    def __init__(self):
        self.p = subprocess.Popen([BIN], stdin=subprocess.PIPE, stdout=subprocess.PIPE, stderr=subprocess.DEVNULL)
        self.i = 0
        self.req('initialize', {"protocolVersion": "2024-11-05", "capabilities": {}, "clientInfo": {"name": "claude-bash", "version": "1"}})
        self.p.stdin.write((json.dumps({"jsonrpc": "2.0", "method": "notifications/initialized"}) + '\n').encode()); self.p.stdin.flush()

    def req(self, method, params, timeout=3600):
        self.i += 1
        self.p.stdin.write((json.dumps({"jsonrpc": "2.0", "id": self.i, "method": method, "params": params}) + '\n').encode())
        self.p.stdin.flush()
        t = time.time()
        while time.time() - t < timeout:
            r, _, _ = select.select([self.p.stdout], [], [], 1)
            if r:
                line = self.p.stdout.readline()
                if not line:
                    raise RuntimeError('server closed')
                msg = json.loads(line)
                if msg.get('id') == self.i:
                    return msg
        raise TimeoutError(method)

    def call(self, tool, args=None, timeout=3600):
        m = self.req('tools/call', {"name": tool, "arguments": args or {}}, timeout)
        if 'error' in m:
            return 'ERROR: ' + json.dumps(m['error'])
        return '\n'.join(c.get('text', '') for c in m['result'].get('content', []))


def call(tool, args=None, timeout=3600):
    c = Client()
    try:
        return c.call(tool, args, timeout)
    finally:
        c.p.terminate()


if __name__ == '__main__':
    tool = sys.argv[1]
    args = json.loads(sys.argv[2]) if len(sys.argv) > 2 else {}
    if len(sys.argv) > 3 and sys.argv[2] == '@file':
        args = {sys.argv[4] if len(sys.argv) > 4 else 'script': open(sys.argv[3]).read()}
    print(call(tool, args))
