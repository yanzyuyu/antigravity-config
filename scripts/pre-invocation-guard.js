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
    await readStdin();
    const result = {
      injectSteps: [
        {
          ephemeralMessage: "[Core] When coding, follow ~/.gemini/config/skills/human-coding/SKILL.md (comment-free, zero slop, zero-trust, stdlib-first, anti-YAGNI). UI/audit skills are manual/on-demand. Reply in 1 short sentence, no bullets."
        }
      ]
    };
    process.stdout.write(JSON.stringify(result));
  } catch {
    process.stdout.write(JSON.stringify({ injectSteps: [] }));
  }
}

main();
