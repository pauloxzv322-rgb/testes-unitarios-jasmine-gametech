(function() {
  const suites = [];
  let currentSuite = null;

  window.describe = function(name, fn) {
    const suite = { name, specs: [] };
    suites.push(suite);
    currentSuite = suite;
    fn();
    currentSuite = null;
  };

  window.it = function(name, fn) {
    if (!currentSuite) return;
    currentSuite.specs.push({ name, fn });
  };

  window.expect = function(actual) {
    return {
      toBe: function(expected) {
        if (actual !== expected) {
          throw new Error(`Esperado ${JSON.stringify(expected)}, mas obteve ${JSON.stringify(actual)}`);
        }
      },
      toEqual: function(expected) {
        if (JSON.stringify(actual) !== JSON.stringify(expected)) {
          throw new Error(`Esperado ${JSON.stringify(expected)}, mas obteve ${JSON.stringify(actual)}`);
        }
      }
    };
  };

  window.addEventListener("DOMContentLoaded", function() {
    let total = 0;
    let failures = 0;
    let html = `
      <div style="font-family: Arial, sans-serif; max-width: 900px; margin: 20px auto; padding: 20px; border: 1px solid #ddd; border-radius: 6px;">
        <h2 style="margin-top:0; color:#8a4182;">Jasmine Standalone - Relatório de Testes (GameTech)</h2>
    `;

    suites.forEach(suite => {
      html += `<h3 style="margin-bottom: 8px; color: #333;">${suite.name}</h3><ul style="list-style:none; padding-left: 15px;">`;
      suite.specs.forEach(spec => {
        total++;
        try {
          spec.fn();
          html += `<li style="color: #2e7d32; margin: 6px 0;">✔ <strong>PASSOU:</strong> ${spec.name}</li>`;
        } catch (err) {
          failures++;
          html += `<li style="color: #c62828; margin: 6px 0;">✘ <strong>FALHOU:</strong> ${spec.name} — <em>${err.message}</em></li>`;
        }
      });
      html += `</ul>`;
    });

    const bannerColor = failures === 0 ? "#2e7d32" : "#c62828";
    const summary = `<div style="background:${bannerColor}; color:#fff; padding: 12px 16px; border-radius: 4px; font-weight: bold; margin-bottom: 20px;">
      ${total} specs, ${failures} failures
    </div>`;

    document.body.innerHTML = html.replace("</h2>", "</h2>" + summary) + "</div>";
  });
})();
