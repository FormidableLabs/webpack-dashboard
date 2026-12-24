"use strict";

const { normalize, sep } = require("path");
const { formatModules, _formatFileName, _formatPercentage } = require("../../utils/format-modules");

describe("format-modules", () => {
  describe("#_formatFileName", () => {
    it("returns a blessed green colored file name", () => {
      const mod = {
        fileName: normalize("foo/bar/test.js")
      };
      expect(_formatFileName(mod)).to.equal(`{green-fg}.${sep}foo${sep}bar${sep}test.js{/}`);
    });

    context("when there is a baseName", () => {
      it("returns a blessed yellow colored file name", () => {
        const mod = {
          fileName: "test.js",
          baseName: normalize("/home/bar/test.js")
        };
        expect(_formatFileName(mod)).to.equal("{yellow-fg}test.js{/}");
      });
    });

    context("when node_modules is present in fileName", () => {
      it("returns a blessed yellow colored file name", () => {
        const mod = {
          fileName: normalize("/node_modules/@foo/test.js"),
          baseName: normalize("/home/bar/node_modules/@foo/test.js")
        };
        expect(_formatFileName(mod)).to.equal(
          `~${sep}{yellow-fg}@foo{/}${sep}{yellow-fg}test.js{/}`
        );
      });
    });
  });

  describe("#_formatPercentage", () => {
    it("returns a precentage as a string", () => {
      // eslint-disable-next-line no-magic-numbers
      expect(_formatPercentage(30, 15)).to.equal("200%");
    });
  });

  describe("#formatModules", () => {
    it("lists the largest modules first", () => {
      const sizes = { a: 10, b: 30, c: 20, d: 50, e: 40 };
      const mods = Object.keys(sizes).map(name => ({
        fileName: normalize(`src/${name}.js`),
        size: { full: sizes[name] }
      }));

      const [header, ...rows] = formatModules(mods);

      expect(header).to.deep.equal(["Name", "Size", "Percent"]);
      expect(rows.map(([name]) => name.trim())).to.deep.equal(
        ["d", "e", "b", "c", "a"].map(name => `{green-fg}.${sep}${normalize(`src/${name}.js`)}{/}`)
      );
    });
  });
});
