import process from "node:process";

function readStdin() {
  return new Promise((resolve) => {
    let data = "";
    process.stdin.setEncoding("utf8");
    process.stdin.on("data", (chunk) => {
      data += chunk;
    });
    process.stdin.on("end", () => {
      resolve(data);
    });
    process.stdin.on("error", () => {
      resolve("");
    });
  });
}

async function main() {
  try {
    const raw = await readStdin();
    if (raw.trim()) {
      const payload = JSON.parse(raw);
      if (payload.error) {
        process.stderr.write(`[post-tool-audit] Step ${payload.stepIdx ?? "?"} returned error: ${payload.error}\n`);
      }
    }
  } catch {
  } finally {
    process.stdout.write(JSON.stringify({}));
  }
}

main();
