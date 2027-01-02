// SPDX-License-Identifier: MIT
// Copyright (c) 2026 Reginald Stadlbauer
// Golf Stats Sync (Golf Launch Monitor Sync) - built from https://github.com/golf-launch-monitor-sync/golf-launch-monitor-sync
"use strict";
(() => {
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __commonJS = (cb, mod) => function __require() {
    try {
      return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
    } catch (e) {
      throw mod = 0, e;
    }
  };

  // node_modules/.pnpm/ajv@8.20.0/node_modules/ajv/dist/runtime/ucs2length.js
  var require_ucs2length = __commonJS({
    "node_modules/.pnpm/ajv@8.20.0/node_modules/ajv/dist/runtime/ucs2length.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      function ucs2length(str2) {
        const len = str2.length;
        let length = 0;
        let pos = 0;
        let value;
        while (pos < len) {
          length++;
          value = str2.charCodeAt(pos++);
          if (value >= 55296 && value <= 56319 && pos < len) {
            value = str2.charCodeAt(pos);
            if ((value & 64512) === 56320)
              pos++;
          }
        }
        return length;
      }
      exports.default = ucs2length;
      ucs2length.code = 'require("ajv/dist/runtime/ucs2length").default';
    }
  });

  // node_modules/.pnpm/fast-deep-equal@3.1.3/node_modules/fast-deep-equal/index.js
  var require_fast_deep_equal = __commonJS({
    "node_modules/.pnpm/fast-deep-equal@3.1.3/node_modules/fast-deep-equal/index.js"(exports, module) {
      "use strict";
      module.exports = function equal(a, b) {
        if (a === b) return true;
        if (a && b && typeof a == "object" && typeof b == "object") {
          if (a.constructor !== b.constructor) return false;
          var length, i, keys;
          if (Array.isArray(a)) {
            length = a.length;
            if (length != b.length) return false;
            for (i = length; i-- !== 0; )
              if (!equal(a[i], b[i])) return false;
            return true;
          }
          if (a.constructor === RegExp) return a.source === b.source && a.flags === b.flags;
          if (a.valueOf !== Object.prototype.valueOf) return a.valueOf() === b.valueOf();
          if (a.toString !== Object.prototype.toString) return a.toString() === b.toString();
          keys = Object.keys(a);
          length = keys.length;
          if (length !== Object.keys(b).length) return false;
          for (i = length; i-- !== 0; )
            if (!Object.prototype.hasOwnProperty.call(b, keys[i])) return false;
          for (i = length; i-- !== 0; ) {
            var key = keys[i];
            if (!equal(a[key], b[key])) return false;
          }
          return true;
        }
        return a !== a && b !== b;
      };
    }
  });

  // node_modules/.pnpm/ajv@8.20.0/node_modules/ajv/dist/runtime/equal.js
  var require_equal = __commonJS({
    "node_modules/.pnpm/ajv@8.20.0/node_modules/ajv/dist/runtime/equal.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      var equal = require_fast_deep_equal();
      equal.code = 'require("ajv/dist/runtime/equal").default';
      exports.default = equal;
    }
  });

  // node_modules/.pnpm/ajv-formats@3.0.1_ajv@8.20.0/node_modules/ajv-formats/dist/formats.js
  var require_formats = __commonJS({
    "node_modules/.pnpm/ajv-formats@3.0.1_ajv@8.20.0/node_modules/ajv-formats/dist/formats.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.formatNames = exports.fastFormats = exports.fullFormats = void 0;
      function fmtDef(validate2, compare) {
        return { validate: validate2, compare };
      }
      exports.fullFormats = {
        // date: http://tools.ietf.org/html/rfc3339#section-5.6
        date: fmtDef(date, compareDate),
        // date-time: http://tools.ietf.org/html/rfc3339#section-5.6
        time: fmtDef(getTime(true), compareTime),
        "date-time": fmtDef(getDateTime(true), compareDateTime),
        "iso-time": fmtDef(getTime(), compareIsoTime),
        "iso-date-time": fmtDef(getDateTime(), compareIsoDateTime),
        // duration: https://tools.ietf.org/html/rfc3339#appendix-A
        duration: /^P(?!$)((\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+S)?)?|(\d+W)?)$/,
        uri,
        "uri-reference": /^(?:[a-z][a-z0-9+\-.]*:)?(?:\/?\/(?:(?:[a-z0-9\-._~!$&'()*+,;=:]|%[0-9a-f]{2})*@)?(?:\[(?:(?:(?:(?:[0-9a-f]{1,4}:){6}|::(?:[0-9a-f]{1,4}:){5}|(?:[0-9a-f]{1,4})?::(?:[0-9a-f]{1,4}:){4}|(?:(?:[0-9a-f]{1,4}:){0,1}[0-9a-f]{1,4})?::(?:[0-9a-f]{1,4}:){3}|(?:(?:[0-9a-f]{1,4}:){0,2}[0-9a-f]{1,4})?::(?:[0-9a-f]{1,4}:){2}|(?:(?:[0-9a-f]{1,4}:){0,3}[0-9a-f]{1,4})?::[0-9a-f]{1,4}:|(?:(?:[0-9a-f]{1,4}:){0,4}[0-9a-f]{1,4})?::)(?:[0-9a-f]{1,4}:[0-9a-f]{1,4}|(?:(?:25[0-5]|2[0-4]\d|[01]?\d\d?)\.){3}(?:25[0-5]|2[0-4]\d|[01]?\d\d?))|(?:(?:[0-9a-f]{1,4}:){0,5}[0-9a-f]{1,4})?::[0-9a-f]{1,4}|(?:(?:[0-9a-f]{1,4}:){0,6}[0-9a-f]{1,4})?::)|[Vv][0-9a-f]+\.[a-z0-9\-._~!$&'()*+,;=:]+)\]|(?:(?:25[0-5]|2[0-4]\d|[01]?\d\d?)\.){3}(?:25[0-5]|2[0-4]\d|[01]?\d\d?)|(?:[a-z0-9\-._~!$&'"()*+,;=]|%[0-9a-f]{2})*)(?::\d*)?(?:\/(?:[a-z0-9\-._~!$&'"()*+,;=:@]|%[0-9a-f]{2})*)*|\/(?:(?:[a-z0-9\-._~!$&'"()*+,;=:@]|%[0-9a-f]{2})+(?:\/(?:[a-z0-9\-._~!$&'"()*+,;=:@]|%[0-9a-f]{2})*)*)?|(?:[a-z0-9\-._~!$&'"()*+,;=:@]|%[0-9a-f]{2})+(?:\/(?:[a-z0-9\-._~!$&'"()*+,;=:@]|%[0-9a-f]{2})*)*)?(?:\?(?:[a-z0-9\-._~!$&'"()*+,;=:@/?]|%[0-9a-f]{2})*)?(?:#(?:[a-z0-9\-._~!$&'"()*+,;=:@/?]|%[0-9a-f]{2})*)?$/i,
        // uri-template: https://tools.ietf.org/html/rfc6570
        "uri-template": /^(?:(?:[^\x00-\x20"'<>%\\^`{|}]|%[0-9a-f]{2})|\{[+#./;?&=,!@|]?(?:[a-z0-9_]|%[0-9a-f]{2})+(?::[1-9][0-9]{0,3}|\*)?(?:,(?:[a-z0-9_]|%[0-9a-f]{2})+(?::[1-9][0-9]{0,3}|\*)?)*\})*$/i,
        // For the source: https://gist.github.com/dperini/729294
        // For test cases: https://mathiasbynens.be/demo/url-regex
        url: /^(?:https?|ftp):\/\/(?:\S+(?::\S*)?@)?(?:(?!(?:10|127)(?:\.\d{1,3}){3})(?!(?:169\.254|192\.168)(?:\.\d{1,3}){2})(?!172\.(?:1[6-9]|2\d|3[0-1])(?:\.\d{1,3}){2})(?:[1-9]\d?|1\d\d|2[01]\d|22[0-3])(?:\.(?:1?\d{1,2}|2[0-4]\d|25[0-5])){2}(?:\.(?:[1-9]\d?|1\d\d|2[0-4]\d|25[0-4]))|(?:(?:[a-z0-9\u{00a1}-\u{ffff}]+-)*[a-z0-9\u{00a1}-\u{ffff}]+)(?:\.(?:[a-z0-9\u{00a1}-\u{ffff}]+-)*[a-z0-9\u{00a1}-\u{ffff}]+)*(?:\.(?:[a-z\u{00a1}-\u{ffff}]{2,})))(?::\d{2,5})?(?:\/[^\s]*)?$/iu,
        email: /^[a-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-z0-9!#$%&'*+/=?^_`{|}~-]+)*@(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z0-9](?:[a-z0-9-]*[a-z0-9])?$/i,
        hostname: /^(?=.{1,253}\.?$)[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\.[a-z0-9](?:[-0-9a-z]{0,61}[0-9a-z])?)*\.?$/i,
        // optimized https://www.safaribooksonline.com/library/view/regular-expressions-cookbook/9780596802837/ch07s16.html
        ipv4: /^(?:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\.){3}(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)$/,
        ipv6: /^((([0-9a-f]{1,4}:){7}([0-9a-f]{1,4}|:))|(([0-9a-f]{1,4}:){6}(:[0-9a-f]{1,4}|((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3})|:))|(([0-9a-f]{1,4}:){5}(((:[0-9a-f]{1,4}){1,2})|:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3})|:))|(([0-9a-f]{1,4}:){4}(((:[0-9a-f]{1,4}){1,3})|((:[0-9a-f]{1,4})?:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}))|:))|(([0-9a-f]{1,4}:){3}(((:[0-9a-f]{1,4}){1,4})|((:[0-9a-f]{1,4}){0,2}:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}))|:))|(([0-9a-f]{1,4}:){2}(((:[0-9a-f]{1,4}){1,5})|((:[0-9a-f]{1,4}){0,3}:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}))|:))|(([0-9a-f]{1,4}:){1}(((:[0-9a-f]{1,4}){1,6})|((:[0-9a-f]{1,4}){0,4}:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}))|:))|(:(((:[0-9a-f]{1,4}){1,7})|((:[0-9a-f]{1,4}){0,5}:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}))|:)))$/i,
        regex,
        // uuid: http://tools.ietf.org/html/rfc4122
        uuid: /^(?:urn:uuid:)?[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/i,
        // JSON-pointer: https://tools.ietf.org/html/rfc6901
        // uri fragment: https://tools.ietf.org/html/rfc3986#appendix-A
        "json-pointer": /^(?:\/(?:[^~/]|~0|~1)*)*$/,
        "json-pointer-uri-fragment": /^#(?:\/(?:[a-z0-9_\-.!$&'()*+,;:=@]|%[0-9a-f]{2}|~0|~1)*)*$/i,
        // relative JSON-pointer: http://tools.ietf.org/html/draft-luff-relative-json-pointer-00
        "relative-json-pointer": /^(?:0|[1-9][0-9]*)(?:#|(?:\/(?:[^~/]|~0|~1)*)*)$/,
        // the following formats are used by the openapi specification: https://spec.openapis.org/oas/v3.0.0#data-types
        // byte: https://github.com/miguelmota/is-base64
        byte,
        // signed 32 bit integer
        int32: { type: "number", validate: validateInt32 },
        // signed 64 bit integer
        int64: { type: "number", validate: validateInt64 },
        // C-type float
        float: { type: "number", validate: validateNumber },
        // C-type double
        double: { type: "number", validate: validateNumber },
        // hint to the UI to hide input strings
        password: true,
        // unchecked string payload
        binary: true
      };
      exports.fastFormats = {
        ...exports.fullFormats,
        date: fmtDef(/^\d\d\d\d-[0-1]\d-[0-3]\d$/, compareDate),
        time: fmtDef(/^(?:[0-2]\d:[0-5]\d:[0-5]\d|23:59:60)(?:\.\d+)?(?:z|[+-]\d\d(?::?\d\d)?)$/i, compareTime),
        "date-time": fmtDef(/^\d\d\d\d-[0-1]\d-[0-3]\dt(?:[0-2]\d:[0-5]\d:[0-5]\d|23:59:60)(?:\.\d+)?(?:z|[+-]\d\d(?::?\d\d)?)$/i, compareDateTime),
        "iso-time": fmtDef(/^(?:[0-2]\d:[0-5]\d:[0-5]\d|23:59:60)(?:\.\d+)?(?:z|[+-]\d\d(?::?\d\d)?)?$/i, compareIsoTime),
        "iso-date-time": fmtDef(/^\d\d\d\d-[0-1]\d-[0-3]\d[t\s](?:[0-2]\d:[0-5]\d:[0-5]\d|23:59:60)(?:\.\d+)?(?:z|[+-]\d\d(?::?\d\d)?)?$/i, compareIsoDateTime),
        // uri: https://github.com/mafintosh/is-my-json-valid/blob/master/formats.js
        uri: /^(?:[a-z][a-z0-9+\-.]*:)(?:\/?\/)?[^\s]*$/i,
        "uri-reference": /^(?:(?:[a-z][a-z0-9+\-.]*:)?\/?\/)?(?:[^\\\s#][^\s#]*)?(?:#[^\\\s]*)?$/i,
        // email (sources from jsen validator):
        // http://stackoverflow.com/questions/201323/using-a-regular-expression-to-validate-an-email-address#answer-8829363
        // http://www.w3.org/TR/html5/forms.html#valid-e-mail-address (search for 'wilful violation')
        email: /^[a-z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?)*$/i
      };
      exports.formatNames = Object.keys(exports.fullFormats);
      function isLeapYear(year) {
        return year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0);
      }
      var DATE = /^(\d\d\d\d)-(\d\d)-(\d\d)$/;
      var DAYS = [0, 31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
      function date(str2) {
        const matches = DATE.exec(str2);
        if (!matches)
          return false;
        const year = +matches[1];
        const month = +matches[2];
        const day = +matches[3];
        return month >= 1 && month <= 12 && day >= 1 && day <= (month === 2 && isLeapYear(year) ? 29 : DAYS[month]);
      }
      function compareDate(d1, d2) {
        if (!(d1 && d2))
          return void 0;
        if (d1 > d2)
          return 1;
        if (d1 < d2)
          return -1;
        return 0;
      }
      var TIME3 = /^(\d\d):(\d\d):(\d\d(?:\.\d+)?)(z|([+-])(\d\d)(?::?(\d\d))?)?$/i;
      function getTime(strictTimeZone) {
        return function time(str2) {
          const matches = TIME3.exec(str2);
          if (!matches)
            return false;
          const hr = +matches[1];
          const min = +matches[2];
          const sec = +matches[3];
          const tz = matches[4];
          const tzSign = matches[5] === "-" ? -1 : 1;
          const tzH = +(matches[6] || 0);
          const tzM = +(matches[7] || 0);
          if (tzH > 23 || tzM > 59 || strictTimeZone && !tz)
            return false;
          if (hr <= 23 && min <= 59 && sec < 60)
            return true;
          const utcMin = min - tzM * tzSign;
          const utcHr = hr - tzH * tzSign - (utcMin < 0 ? 1 : 0);
          return (utcHr === 23 || utcHr === -1) && (utcMin === 59 || utcMin === -1) && sec < 61;
        };
      }
      function compareTime(s1, s2) {
        if (!(s1 && s2))
          return void 0;
        const t1 = (/* @__PURE__ */ new Date("2020-01-01T" + s1)).valueOf();
        const t2 = (/* @__PURE__ */ new Date("2020-01-01T" + s2)).valueOf();
        if (!(t1 && t2))
          return void 0;
        return t1 - t2;
      }
      function compareIsoTime(t1, t2) {
        if (!(t1 && t2))
          return void 0;
        const a1 = TIME3.exec(t1);
        const a2 = TIME3.exec(t2);
        if (!(a1 && a2))
          return void 0;
        t1 = a1[1] + a1[2] + a1[3];
        t2 = a2[1] + a2[2] + a2[3];
        if (t1 > t2)
          return 1;
        if (t1 < t2)
          return -1;
        return 0;
      }
      var DATE_TIME_SEPARATOR = /t|\s/i;
      function getDateTime(strictTimeZone) {
        const time = getTime(strictTimeZone);
        return function date_time(str2) {
          const dateTime = str2.split(DATE_TIME_SEPARATOR);
          return dateTime.length === 2 && date(dateTime[0]) && time(dateTime[1]);
        };
      }
      function compareDateTime(dt1, dt2) {
        if (!(dt1 && dt2))
          return void 0;
        const d1 = new Date(dt1).valueOf();
        const d2 = new Date(dt2).valueOf();
        if (!(d1 && d2))
          return void 0;
        return d1 - d2;
      }
      function compareIsoDateTime(dt1, dt2) {
        if (!(dt1 && dt2))
          return void 0;
        const [d1, t1] = dt1.split(DATE_TIME_SEPARATOR);
        const [d2, t2] = dt2.split(DATE_TIME_SEPARATOR);
        const res = compareDate(d1, d2);
        if (res === void 0)
          return void 0;
        return res || compareTime(t1, t2);
      }
      var NOT_URI_FRAGMENT = /\/|:/;
      var URI = /^(?:[a-z][a-z0-9+\-.]*:)(?:\/?\/(?:(?:[a-z0-9\-._~!$&'()*+,;=:]|%[0-9a-f]{2})*@)?(?:\[(?:(?:(?:(?:[0-9a-f]{1,4}:){6}|::(?:[0-9a-f]{1,4}:){5}|(?:[0-9a-f]{1,4})?::(?:[0-9a-f]{1,4}:){4}|(?:(?:[0-9a-f]{1,4}:){0,1}[0-9a-f]{1,4})?::(?:[0-9a-f]{1,4}:){3}|(?:(?:[0-9a-f]{1,4}:){0,2}[0-9a-f]{1,4})?::(?:[0-9a-f]{1,4}:){2}|(?:(?:[0-9a-f]{1,4}:){0,3}[0-9a-f]{1,4})?::[0-9a-f]{1,4}:|(?:(?:[0-9a-f]{1,4}:){0,4}[0-9a-f]{1,4})?::)(?:[0-9a-f]{1,4}:[0-9a-f]{1,4}|(?:(?:25[0-5]|2[0-4]\d|[01]?\d\d?)\.){3}(?:25[0-5]|2[0-4]\d|[01]?\d\d?))|(?:(?:[0-9a-f]{1,4}:){0,5}[0-9a-f]{1,4})?::[0-9a-f]{1,4}|(?:(?:[0-9a-f]{1,4}:){0,6}[0-9a-f]{1,4})?::)|[Vv][0-9a-f]+\.[a-z0-9\-._~!$&'()*+,;=:]+)\]|(?:(?:25[0-5]|2[0-4]\d|[01]?\d\d?)\.){3}(?:25[0-5]|2[0-4]\d|[01]?\d\d?)|(?:[a-z0-9\-._~!$&'()*+,;=]|%[0-9a-f]{2})*)(?::\d*)?(?:\/(?:[a-z0-9\-._~!$&'()*+,;=:@]|%[0-9a-f]{2})*)*|\/(?:(?:[a-z0-9\-._~!$&'()*+,;=:@]|%[0-9a-f]{2})+(?:\/(?:[a-z0-9\-._~!$&'()*+,;=:@]|%[0-9a-f]{2})*)*)?|(?:[a-z0-9\-._~!$&'()*+,;=:@]|%[0-9a-f]{2})+(?:\/(?:[a-z0-9\-._~!$&'()*+,;=:@]|%[0-9a-f]{2})*)*)(?:\?(?:[a-z0-9\-._~!$&'()*+,;=:@/?]|%[0-9a-f]{2})*)?(?:#(?:[a-z0-9\-._~!$&'()*+,;=:@/?]|%[0-9a-f]{2})*)?$/i;
      function uri(str2) {
        return NOT_URI_FRAGMENT.test(str2) && URI.test(str2);
      }
      var BYTE = /^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$/gm;
      function byte(str2) {
        BYTE.lastIndex = 0;
        return BYTE.test(str2);
      }
      var MIN_INT32 = -(2 ** 31);
      var MAX_INT32 = 2 ** 31 - 1;
      function validateInt32(value) {
        return Number.isInteger(value) && value <= MAX_INT32 && value >= MIN_INT32;
      }
      function validateInt64(value) {
        return Number.isInteger(value);
      }
      function validateNumber() {
        return true;
      }
      var Z_ANCHOR = /[^\\]\\Z/;
      function regex(str2) {
        if (Z_ANCHOR.test(str2))
          return false;
        try {
          new RegExp(str2);
          return true;
        } catch (e) {
          return false;
        }
      }
    }
  });

  // spec/guard/limits.json
  var limits_default = {
    $comment: "The load guard's limits (spec/guard.md). Normative: a client of this project never exceeds them, whatever a target's plan says. Counted per provider account, across restarts. `first_fill`: the higher limits of the first fill, for `window_s` from this client's first request to that account, decided and kept by the guard alone (since version 2). `older_keeps`: what a request for older data (a history chunk, a coach's pupils) leaves of the hour's and the day's limit for the regular sync (since version 3).",
    version: 3,
    concurrency: 1,
    pause_s: { min: 1, max: 3 },
    per_run: 40,
    per_hour: 60,
    hour_window_s: 3600,
    per_day: 300,
    day_window_s: 86400,
    first_fill: {
      window_s: 172800,
      pause_s: { min: 1, max: 1.5 },
      per_run: 150,
      per_hour: 450,
      per_day: 1500
    },
    older_keeps: { per_hour: 20, per_day: 60 },
    backoff: {
      statuses: "429, 500-599, 0 (no response)",
      first_s: 60,
      factor: 2,
      max_s: 3600
    },
    log_days: 14
  };

  // spec/plan/rules.json
  var rules_default = {
    $comment: "The reference planning rules of a target (spec/planning.md). Informative: a target may plan more gently; the load guard (spec/guard/limits.json) holds regardless. `fill_*` (since version 4): the first fill, for `fill_window_s` from a connection's first sync; `fill_old_chunks_day` 20 since version 5. `others_*` (since version 6, spec 1.37.0): the one check of someone else's activities on the account. `pupils_*` (since version 7, spec 1.38.0): a coach's pupils' sessions, asked apart in a regular plan. `delivery_wanted_history` and `pupils_again_most` (since version 8, spec 1.42.0): the club's delivery of sessions held from before 1.41.0, asked once more. `thin_*` (since version 9, spec 1.45.0): the thinned history - whole from 1 October `thin_years_back` years before the current one, before it at most `thin_per_month` sessions a month, all of it while the account holds fewer than `thin_whole_below`. `pupils_wanted_most`, `pupils_wanted_gap_s` and `pupils_listed_most` (since version 10, spec 1.46.0): a coach's pupils on request - the list of their activities whole, their sessions only as the target names them.",
    version: 10,
    regular_gap_min: { min: 38, max: 52 },
    open_gap_s: 600,
    connect_gap_s: 120,
    recent_days: 90,
    first_season_month: 10,
    first_max_days: 400,
    history_days: 5475,
    max_window_days: 730,
    window_slack_days: 3,
    sync_max_sessions: 40,
    first_max_sessions: 40,
    first_round_shots: 25,
    sync_round_shots: 10,
    history_chunk_sessions: 10,
    history_pause_s: { min: 60, max: 120 },
    fill_window_s: 172800,
    fill_chunk_sessions: 50,
    fill_old_pause_s: { min: 1500, max: 1740 },
    fill_old_chunks_day: 20,
    barren_chunks: 5,
    max_tries: 3,
    max_waiting: 200,
    max_given_up: 2e3,
    lease_s: 300,
    rounds_wanted_regular: 5,
    rounds_wanted_days: 30,
    rounds_wanted_history: 25,
    history_rounds_page: 50,
    history_rounds_pages: 2,
    rounds_skip_slack: 10,
    sessions_wanted_history: 10,
    sessions_again_tries: 3,
    pace_floor: 0.5,
    away_s: 600,
    back_gap_s: 120,
    back_window_s: 1800,
    stay_gap_s: 300,
    seen_s: 600,
    others_tries: 5,
    others_ids_most: 2e3,
    pupils_days: 400,
    pupils_max_sessions: 10,
    pupils_gap_s: 10800,
    pupils_more_gap_s: 7200,
    pupils_probe_s: 604800,
    pupils_ids_most: 2e3,
    delivery_wanted_history: 10,
    pupils_again_most: 5,
    thin_years_back: 2,
    thin_per_month: 4,
    thin_whole_below: 300,
    thin_listed_most: 1e4,
    pupils_wanted_most: 40,
    pupils_wanted_gap_s: 60,
    pupils_listed_most: 2e3
  };

  // spec/hcp/clicks.json
  var clicks_default = {
    $comment: "How a client that clicks for the player operates golf.de's own page (spec/hcp.md, *A client that observes and clicks for the player*). Normative for the clicking: no option, plan field or setting loosens it; the numbers move down after a measurement, never up without one. `auto_look_minutes`: how often a client may look whether to start a run by itself (since 1.16.0: it asks only the target's plan, and only while the player is signed in). `max_cards`, `max_missing_cards`, `card_settle_ms` (since 1.48.0): the scorecards a run opens for their picture - at most this many, of results that count for the handicap (of every year since 1.51.0, the newest first; before only of the last two years - widened without a measurement as the maintainer's choice, an exception to the rule above: the pace per page and `max_cards` per run stay, only the older cards come in later runs); a few that don't show in a row end that part of the run; the picture is taken this long after the card's answer, once golf.de's page has drawn it. `answer_wait_ms` for a card in pieces (since 1.53.0): for each piece, from the one before.",
    version: 4,
    pause_ms: [
      3e3,
      6e3
    ],
    answer_wait_ms: 3e4,
    max_history_pages: 60,
    max_lists: 100,
    list_years: 2,
    list_again_days: 7,
    max_missing_lists: 3,
    runs_per_day: 3,
    auto_look_minutes: 30,
    max_cards: 50,
    max_missing_cards: 3,
    card_settle_ms: 1500
  };

  // packages/spec/src/olmd.ts
  var FORMAT = "olmd/1";

  // glmsync-standalone:olmd-check
  var validate = validate20;
  var schema31 = { "$schema": "https://json-schema.org/draft/2020-12/schema", "$id": "https://golf-launch-monitor-sync.github.io/schemas/olmd-1.schema.json", "title": "Open Launch Monitor Data, version 1 (olmd/1)", "description": "A batch of launch monitor history: practice sessions with their shots, and simulator rounds with their holes and shots. SI units, RFC 3339 times with zone. Unknown values are left out, never null. See spec/olmd.md. SPDX-License-Identifier: MIT. Copyright (c) 2026 Reginald Stadlbauer.", "type": "object", "required": ["format", "provider", "account_ref", "generated_at", "sessions", "rounds"], "additionalProperties": false, "properties": { "format": { "const": "olmd/1" }, "provider": { "$ref": "#/$defs/slug", "description": "Where the data comes from, e.g. 'trackman'." }, "account_ref": { "type": "string", "pattern": "^[A-Za-z0-9_-]{16,128}$", "description": "Which provider account, without naming it: base64url SHA-256 of 'olmd-account-v1|salt|provider|subject' (spec/olmd.md)." }, "generated_at": { "$ref": "#/$defs/time" }, "generator": { "type": "object", "additionalProperties": false, "required": ["name"], "properties": { "name": { "type": "string", "minLength": 1, "maxLength": 100 }, "version": { "type": "string", "minLength": 1, "maxLength": 50 } } }, "sync": { "type": "object", "description": "The plan this batch answers (absent in a file export).", "additionalProperties": false, "properties": { "plan_id": { "type": "string", "minLength": 1, "maxLength": 200 }, "reason": { "enum": ["connect", "open", "timer", "manual", "backfill"] } } }, "sessions": { "type": "array", "items": { "$ref": "#/$defs/session" } }, "rounds": { "type": "array", "items": { "$ref": "#/$defs/round" } }, "failed": { "type": "array", "description": "Sessions the provider could not send this time: a later sync asks again.", "items": { "type": "object", "additionalProperties": false, "required": ["external_id"], "properties": { "external_id": { "$ref": "#/$defs/id" }, "started_at": { "$ref": "#/$defs/time" } } } }, "progress": { "type": "object", "description": "How far the fetch got through the provider's history.", "additionalProperties": false, "minProperties": 1, "properties": { "more_available": { "type": "boolean" }, "oldest_seen": { "$ref": "#/$defs/time" }, "skipped_known": { "type": "integer", "minimum": 0 }, "sessions_left": { "type": "integer", "minimum": 0, "description": "Since 1.7.0: sessions the provider listed for this fetch's window that the target neither has nor gave up, and that this batch didn't carry (one in failed counts)." }, "oldest_listed": { "$ref": "#/$defs/time", "description": "Since 1.7.0: the oldest activity (session or round) the provider listed for this fetch's window." }, "rounds_end": { "type": "boolean", "description": "Since 1.20.0: in a history chunk that listed the older scorecards (the plan's rounds_skip), whether the provider's list of scorecards ended (or reached since) within the pages it listed." }, "sessions_asked": { "type": "array", "maxItems": 1e3, "items": { "type": "string", "minLength": 1, "maxLength": 200 }, "description": "Since 1.25.0: in a history chunk whose plan named sessions_wanted, the external ids of those the provider answered for in this chunk (with shots, without, or failing that session alone); one the chunk never got to is not among them." }, "others": { "type": "array", "maxItems": 4e3, "items": { "type": "string", "minLength": 1, "maxLength": 400 }, "description": "Since 1.37.0: of the external ids the plan named (known_ids, others_ids), those the provider lists as someone else's on the account (a coach's pupils): the target removes what it holds under them." }, "others_checked": { "type": "boolean", "description": "Since 1.37.0: with a plan's others_since, true once the client listed someone else's activities back to it and through." }, "thin_listed": { "type": "array", "maxItems": 1e4, "description": "Since 1.45.0: in a history chunk whose plan carried thin.before, once the activity list came whole, the sessions it listed that started before that line and that the plan named nowhere (known_ids, give_up, sessions_wanted) - not fetched; newest first. The target picks from them (planning.md, The thinned history).", "items": { "type": "object", "additionalProperties": false, "required": ["external_id", "started_at"], "properties": { "external_id": { "$ref": "#/$defs/id" }, "started_at": { "$ref": "#/$defs/time" } } } }, "requests": { "type": "object", "description": "Since 1.65.0: what this fetch asked of the provider, counted - never an id or a value (olmd.md, progress). For showing; a target plans nothing by it.", "additionalProperties": false, "required": ["total"], "properties": { "total": { "type": "integer", "minimum": 0, "description": "Requests sent, answered or not." }, "kinds": { "type": "object", "description": "Of them, how many of each kind, as the guard's log names them.", "minProperties": 1, "maxProperties": 20, "propertyNames": { "pattern": "^[a-z][a-z0-9_]{0,31}$" }, "additionalProperties": { "type": "integer", "minimum": 1 } }, "statuses": { "type": "object", "description": "Of them, how many ended with each HTTP status; none: no answer.", "minProperties": 1, "maxProperties": 20, "propertyNames": { "pattern": "^([1-5][0-9]{2}|none)$" }, "additionalProperties": { "type": "integer", "minimum": 1 } }, "held": { "type": "array", "description": "Why the load guard held a request of this fetch, if it did (guard.md); storage: its counts could not be kept.", "minItems": 1, "maxItems": 7, "uniqueItems": true, "items": { "enum": ["backoff", "busy", "pause", "per_day", "per_hour", "per_run", "storage"] } }, "stood": { "const": true, "description": "Since 1.67.0: the device held the client still in a request of this fetch, or the guard's pause that held it (backoff) is from such a request. That request ended without an answer, which says nothing of the provider." }, "hour": { "type": "integer", "minimum": 0, "description": "Requests this client counted for the account in the last 60 minutes as the fetch ended, those of other runs included." }, "day": { "type": "integer", "minimum": 0, "description": "The same over the last 24 hours." } } } } }, "pupils": { "type": "object", "description": "Since 1.38.0, answering a plan's pupils part: a coach's pupils' sessions on the account, never the player's own (spec/planning.md, A coach's pupils).", "additionalProperties": false, "required": ["people"], "properties": { "people": { "type": "array", "maxItems": 1e3, "items": { "$ref": "#/$defs/pupil" } }, "more": { "type": "boolean", "description": "Pupils' sessions of the window are left for a later plan." }, "complete": { "type": "boolean", "description": "The pupils' activities of the window were listed through." }, "coach": { "type": "boolean", "description": "Whether the account has pupils at all; absent when the provider didn't say." }, "rounds": { "type": "boolean", "description": "Since 1.39.0: this answer looked at the pupils' rounds too (a client that can pupil_rounds)." }, "listed": { "type": "array", "maxItems": 2e3, "description": "Since 1.46.0, answering a part with list (a client that can pupils_list): the pupils' activities the provider listed in that window, newest first - a session by its id, a round by the round's own id (spec/planning.md, A coach's pupils on request).", "items": { "type": "object", "additionalProperties": false, "required": ["external_id", "started_at", "ref"], "properties": { "external_id": { "$ref": "#/$defs/id" }, "started_at": { "$ref": "#/$defs/time" }, "ref": { "$ref": "#/$defs/id" }, "round": { "const": true }, "hint": { "type": "string", "minLength": 1, "maxLength": 300, "description": "The client's own word to fetch it later without listing again; a target hands it back unchanged." } } } }, "oldest_seen": { "$ref": "#/$defs/time" }, "failed": { "type": "array", "maxItems": 100, "items": { "type": "object", "additionalProperties": false, "required": ["external_id"], "properties": { "external_id": { "$ref": "#/$defs/id" }, "started_at": { "$ref": "#/$defs/time" } } } } } }, "notice": { "$ref": "#/$defs/notice" }, "test": { "const": true, "description": "Since 1.8.0: made from a target's test scenario, not fetched from the provider (spec/test-mode.md). A target takes it only for a test account." }, "extra": { "$ref": "#/$defs/extra" } }, "$defs": { "slug": { "type": "string", "pattern": "^[a-z][a-z0-9_-]{1,39}$" }, "id": { "type": "string", "minLength": 1, "maxLength": 400 }, "time": { "type": "string", "format": "date-time", "pattern": "^[0-9]{4}-[0-9]{2}-[0-9]{2}T[0-9]{2}:[0-9]{2}:[0-9]{2}(\\.[0-9]{1,9})?(Z|[+-][0-9]{2}:[0-9]{2})$" }, "number": { "type": "number" }, "distance": { "type": "number", "minimum": 0, "maximum": 1e3 }, "extra": { "type": "object", "description": "Anything a producer wants to keep that has no field (yet). Read as data, never executed." }, "club": { "type": "string", "minLength": 1, "maxLength": 40, "description": "Canonical code (Dr, 3W, 4H, 7i, PW, GW, SW, LW, 56°, Putter) where one fits, else the name as the player set it." }, "club_raw": { "type": "string", "minLength": 1, "maxLength": 100, "description": "The club as the provider names it." }, "notice": { "type": "object", "additionalProperties": false, "required": ["code"], "properties": { "code": { "enum": ["auth_expired", "guard_limit", "provider_unavailable", "provider_blocked", "partial"] }, "message": { "type": "string", "maxLength": 500 }, "until": { "$ref": "#/$defs/time" } } }, "session": { "type": "object", "additionalProperties": false, "required": ["external_id", "kind", "shots"], "properties": { "external_id": { "$ref": "#/$defs/id" }, "started_at": { "$ref": "#/$defs/time" }, "kind": { "enum": ["range", "simulator", "shot_analysis", "map_my_bag", "combine", "find_my_distance", "virtual_range", "course_practice", "other"] }, "kind_raw": { "type": "string", "minLength": 1, "maxLength": 100 }, "location": { "type": "object", "additionalProperties": false, "minProperties": 1, "properties": { "name": { "type": "string", "minLength": 1, "maxLength": 200 }, "facility": { "type": "string", "minLength": 1, "maxLength": 200 } } }, "device": { "type": "object", "additionalProperties": false, "required": ["maker"], "properties": { "maker": { "$ref": "#/$defs/slug" }, "model": { "type": "string", "minLength": 1, "maxLength": 100 } } }, "listed_shots": { "type": "integer", "minimum": 0, "description": "Since 1.63.0: how many shots the provider's list showed of this session when it was fetched." }, "shots": { "type": "array", "items": { "$ref": "#/$defs/shot" } }, "extra": { "$ref": "#/$defs/extra" } } }, "pupil": { "type": "object", "description": "Since 1.38.0: one pupil of the coach and the sessions of this batch recorded for him; since 1.39.0 his rounds too.", "additionalProperties": false, "required": ["ref", "sessions"], "properties": { "ref": { "$ref": "#/$defs/id", "description": "The provider's own id of the pupil on the coach's account (Trackman: his player's id)." }, "name": { "type": "string", "minLength": 1, "maxLength": 200, "description": "The name the coach keeps for the pupil, for showing." }, "email_ref": { "type": "string", "pattern": "^[0-9a-f]{64}$", "description": "The pupil's e-mail as reference/pupils.py's email_ref hashes it; never the address." }, "sessions": { "type": "array", "maxItems": 100, "items": { "$ref": "#/$defs/session" } }, "rounds": { "type": "array", "maxItems": 100, "items": { "$ref": "#/$defs/round" }, "description": "Since 1.39.0: his rounds the coach recorded, as in the batch's rounds (with their shots where fetched); absent: none this time." } } }, "shot": { "type": "object", "additionalProperties": false, "properties": { "played_at": { "$ref": "#/$defs/time" }, "club": { "$ref": "#/$defs/club" }, "club_raw": { "$ref": "#/$defs/club_raw" }, "ball": { "$ref": "#/$defs/ball" }, "club_delivery": { "$ref": "#/$defs/club_delivery" }, "flight": { "$ref": "#/$defs/flight" }, "target": { "type": "object", "additionalProperties": false, "minProperties": 1, "properties": { "distance_m": { "$ref": "#/$defs/number" } } }, "extra": { "$ref": "#/$defs/extra" } } }, "ball": { "type": "object", "additionalProperties": false, "minProperties": 1, "properties": { "speed_mps": { "$ref": "#/$defs/number" }, "launch_angle_deg": { "$ref": "#/$defs/number" }, "launch_direction_deg": { "$ref": "#/$defs/number" }, "spin_rpm": { "$ref": "#/$defs/number" }, "spin_axis_deg": { "$ref": "#/$defs/number" } } }, "club_delivery": { "type": "object", "additionalProperties": false, "minProperties": 1, "properties": { "speed_mps": { "$ref": "#/$defs/number" }, "attack_angle_deg": { "$ref": "#/$defs/number" }, "path_deg": { "$ref": "#/$defs/number" }, "face_angle_deg": { "$ref": "#/$defs/number" }, "face_to_path_deg": { "$ref": "#/$defs/number" }, "dynamic_loft_deg": { "$ref": "#/$defs/number" }, "smash_factor": { "$ref": "#/$defs/number" }, "low_point_distance_m": { "$ref": "#/$defs/number" }, "low_point_height_m": { "$ref": "#/$defs/number" }, "low_point_side_m": { "$ref": "#/$defs/number" }, "impact_offset_m": { "$ref": "#/$defs/number" }, "impact_height_m": { "$ref": "#/$defs/number" } } }, "flight": { "type": "object", "additionalProperties": false, "minProperties": 1, "properties": { "carry_m": { "$ref": "#/$defs/number" }, "total_m": { "$ref": "#/$defs/number" }, "side_m": { "$ref": "#/$defs/number" }, "total_side_m": { "$ref": "#/$defs/number" }, "curve_m": { "$ref": "#/$defs/number" }, "apex_m": { "$ref": "#/$defs/number" }, "landing_angle_deg": { "$ref": "#/$defs/number" }, "flight_time_s": { "$ref": "#/$defs/number" } } }, "round": { "type": "object", "additionalProperties": false, "required": ["external_id"], "properties": { "external_id": { "$ref": "#/$defs/id" }, "kind": { "enum": ["simulator", "course"] }, "played_at": { "$ref": "#/$defs/time" }, "course": { "type": "object", "additionalProperties": false, "required": ["name"], "properties": { "name": { "type": "string", "minLength": 1, "maxLength": 200 } } }, "tee": { "type": "object", "additionalProperties": false, "required": ["name"], "properties": { "name": { "type": "string", "minLength": 1, "maxLength": 100 } } }, "holes_played": { "type": "integer" }, "par": { "type": "integer" }, "gross_score": { "type": "integer" }, "to_par": { "type": "integer" }, "stats": { "type": "object", "additionalProperties": false, "minProperties": 1, "properties": { "putts": { "type": "integer" }, "greens_in_regulation": { "type": "integer" }, "fairways_hit": { "type": "integer" }, "fairways_left": { "type": "integer" }, "fairways_right": { "type": "integer" }, "drive_average_m": { "$ref": "#/$defs/number" }, "mulligans": { "type": "integer", "minimum": 0, "description": "Since 1.59.0: shots taken again over the round (mulligans), counted in no score and not among the shots." } } }, "holes": { "type": "array", "items": { "type": "object", "additionalProperties": false, "required": ["number"], "properties": { "number": { "type": "integer", "minimum": 1, "maximum": 36 }, "par": { "type": "integer" }, "score": { "type": "integer" }, "putts": { "type": "integer" }, "gir": { "type": "boolean" }, "mulligans": { "type": "integer", "minimum": 0, "description": "Since 1.59.0: shots taken again on this hole (mulligans), counted in no score and not among the shots." } } } }, "shots": { "type": "array", "description": "Each shot of the round. Absent: not fetched (yet). Empty: the provider has none.", "items": { "$ref": "#/$defs/round_shot" } }, "shots_measured": { "const": true, "description": "The shots were asked for with their ball and club data (1.4.0): a shot without them has none at the provider. Absent: they weren't asked for." }, "extra": { "$ref": "#/$defs/extra" } } }, "round_shot": { "type": "object", "additionalProperties": false, "required": ["hole", "number"], "properties": { "hole": { "type": "integer", "minimum": 1, "maximum": 36 }, "number": { "type": "integer", "minimum": 1, "maximum": 30 }, "club": { "$ref": "#/$defs/club" }, "club_raw": { "$ref": "#/$defs/club_raw" }, "lie_before": { "type": "string", "minLength": 1, "maxLength": 40 }, "lie_after": { "type": "string", "minLength": 1, "maxLength": 40 }, "result": { "type": "string", "minLength": 1, "maxLength": 40 }, "penalty_strokes": { "type": "integer", "minimum": 0, "maximum": 5 }, "to_pin_before_m": { "$ref": "#/$defs/distance" }, "to_pin_after_m": { "$ref": "#/$defs/distance" }, "rest_side_m": { "type": "number", "minimum": -1e3, "maximum": 1e3 }, "rest_long_m": { "type": "number", "minimum": -1e3, "maximum": 1e3 }, "target_m": { "$ref": "#/$defs/distance" }, "carry_m": { "$ref": "#/$defs/distance" }, "total_m": { "$ref": "#/$defs/distance" }, "ball": { "$ref": "#/$defs/ball" }, "club_delivery": { "$ref": "#/$defs/club_delivery" }, "flight": { "$ref": "#/$defs/flight", "description": "Carry and total stay the round shot's own carry_m and total_m." }, "extra": { "$ref": "#/$defs/extra" } } } } };
  var func1 = Object.prototype.hasOwnProperty;
  var func2 = require_ucs2length().default;
  var func0 = require_equal().default;
  var pattern4 = new RegExp("^[a-z][a-z0-9_-]{1,39}$", "u");
  var pattern5 = new RegExp("^[A-Za-z0-9_-]{16,128}$", "u");
  var pattern6 = new RegExp("^[0-9]{4}-[0-9]{2}-[0-9]{2}T[0-9]{2}:[0-9]{2}:[0-9]{2}(\\.[0-9]{1,9})?(Z|[+-][0-9]{2}:[0-9]{2})$", "u");
  var pattern15 = new RegExp("^[a-z][a-z0-9_]{0,31}$", "u");
  var pattern16 = new RegExp("^([1-5][0-9]{2}|none)$", "u");
  var formats0 = require_formats().fullFormats["date-time"];
  var schema34 = { "type": "object", "additionalProperties": false, "required": ["external_id", "kind", "shots"], "properties": { "external_id": { "$ref": "#/$defs/id" }, "started_at": { "$ref": "#/$defs/time" }, "kind": { "enum": ["range", "simulator", "shot_analysis", "map_my_bag", "combine", "find_my_distance", "virtual_range", "course_practice", "other"] }, "kind_raw": { "type": "string", "minLength": 1, "maxLength": 100 }, "location": { "type": "object", "additionalProperties": false, "minProperties": 1, "properties": { "name": { "type": "string", "minLength": 1, "maxLength": 200 }, "facility": { "type": "string", "minLength": 1, "maxLength": 200 } } }, "device": { "type": "object", "additionalProperties": false, "required": ["maker"], "properties": { "maker": { "$ref": "#/$defs/slug" }, "model": { "type": "string", "minLength": 1, "maxLength": 100 } } }, "listed_shots": { "type": "integer", "minimum": 0, "description": "Since 1.63.0: how many shots the provider's list showed of this session when it was fetched." }, "shots": { "type": "array", "items": { "$ref": "#/$defs/shot" } }, "extra": { "$ref": "#/$defs/extra" } } };
  function validate23(data, { instancePath = "", parentData, parentDataProperty, rootData = data, dynamicAnchors = {} } = {}) {
    let vErrors = null;
    let errors = 0;
    const evaluated0 = validate23.evaluated;
    if (evaluated0.dynamicProps) {
      evaluated0.props = void 0;
    }
    if (evaluated0.dynamicItems) {
      evaluated0.items = void 0;
    }
    if (data && typeof data == "object" && !Array.isArray(data)) {
      if (Object.keys(data).length < 1) {
        const err0 = { instancePath, schemaPath: "#/minProperties", keyword: "minProperties", params: { limit: 1 }, message: "must NOT have fewer than 1 properties" };
        if (vErrors === null) {
          vErrors = [err0];
        } else {
          vErrors.push(err0);
        }
        errors++;
      }
      for (const key0 in data) {
        if (!(key0 === "speed_mps" || key0 === "launch_angle_deg" || key0 === "launch_direction_deg" || key0 === "spin_rpm" || key0 === "spin_axis_deg")) {
          const err1 = { instancePath, schemaPath: "#/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: key0 }, message: "must NOT have additional properties" };
          if (vErrors === null) {
            vErrors = [err1];
          } else {
            vErrors.push(err1);
          }
          errors++;
        }
      }
      if (data.speed_mps !== void 0) {
        let data0 = data.speed_mps;
        if (!(typeof data0 == "number" && isFinite(data0))) {
          const err2 = { instancePath: instancePath + "/speed_mps", schemaPath: "#/$defs/number/type", keyword: "type", params: { type: "number" }, message: "must be number" };
          if (vErrors === null) {
            vErrors = [err2];
          } else {
            vErrors.push(err2);
          }
          errors++;
        }
      }
      if (data.launch_angle_deg !== void 0) {
        let data1 = data.launch_angle_deg;
        if (!(typeof data1 == "number" && isFinite(data1))) {
          const err3 = { instancePath: instancePath + "/launch_angle_deg", schemaPath: "#/$defs/number/type", keyword: "type", params: { type: "number" }, message: "must be number" };
          if (vErrors === null) {
            vErrors = [err3];
          } else {
            vErrors.push(err3);
          }
          errors++;
        }
      }
      if (data.launch_direction_deg !== void 0) {
        let data2 = data.launch_direction_deg;
        if (!(typeof data2 == "number" && isFinite(data2))) {
          const err4 = { instancePath: instancePath + "/launch_direction_deg", schemaPath: "#/$defs/number/type", keyword: "type", params: { type: "number" }, message: "must be number" };
          if (vErrors === null) {
            vErrors = [err4];
          } else {
            vErrors.push(err4);
          }
          errors++;
        }
      }
      if (data.spin_rpm !== void 0) {
        let data3 = data.spin_rpm;
        if (!(typeof data3 == "number" && isFinite(data3))) {
          const err5 = { instancePath: instancePath + "/spin_rpm", schemaPath: "#/$defs/number/type", keyword: "type", params: { type: "number" }, message: "must be number" };
          if (vErrors === null) {
            vErrors = [err5];
          } else {
            vErrors.push(err5);
          }
          errors++;
        }
      }
      if (data.spin_axis_deg !== void 0) {
        let data4 = data.spin_axis_deg;
        if (!(typeof data4 == "number" && isFinite(data4))) {
          const err6 = { instancePath: instancePath + "/spin_axis_deg", schemaPath: "#/$defs/number/type", keyword: "type", params: { type: "number" }, message: "must be number" };
          if (vErrors === null) {
            vErrors = [err6];
          } else {
            vErrors.push(err6);
          }
          errors++;
        }
      }
    } else {
      const err7 = { instancePath, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" };
      if (vErrors === null) {
        vErrors = [err7];
      } else {
        vErrors.push(err7);
      }
      errors++;
    }
    validate23.errors = vErrors;
    return errors === 0;
  }
  validate23.evaluated = { "props": true, "dynamicProps": false, "dynamicItems": false };
  var schema48 = { "type": "object", "additionalProperties": false, "minProperties": 1, "properties": { "speed_mps": { "$ref": "#/$defs/number" }, "attack_angle_deg": { "$ref": "#/$defs/number" }, "path_deg": { "$ref": "#/$defs/number" }, "face_angle_deg": { "$ref": "#/$defs/number" }, "face_to_path_deg": { "$ref": "#/$defs/number" }, "dynamic_loft_deg": { "$ref": "#/$defs/number" }, "smash_factor": { "$ref": "#/$defs/number" }, "low_point_distance_m": { "$ref": "#/$defs/number" }, "low_point_height_m": { "$ref": "#/$defs/number" }, "low_point_side_m": { "$ref": "#/$defs/number" }, "impact_offset_m": { "$ref": "#/$defs/number" }, "impact_height_m": { "$ref": "#/$defs/number" } } };
  function validate25(data, { instancePath = "", parentData, parentDataProperty, rootData = data, dynamicAnchors = {} } = {}) {
    let vErrors = null;
    let errors = 0;
    const evaluated0 = validate25.evaluated;
    if (evaluated0.dynamicProps) {
      evaluated0.props = void 0;
    }
    if (evaluated0.dynamicItems) {
      evaluated0.items = void 0;
    }
    if (data && typeof data == "object" && !Array.isArray(data)) {
      if (Object.keys(data).length < 1) {
        const err0 = { instancePath, schemaPath: "#/minProperties", keyword: "minProperties", params: { limit: 1 }, message: "must NOT have fewer than 1 properties" };
        if (vErrors === null) {
          vErrors = [err0];
        } else {
          vErrors.push(err0);
        }
        errors++;
      }
      for (const key0 in data) {
        if (!func1.call(schema48.properties, key0)) {
          const err1 = { instancePath, schemaPath: "#/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: key0 }, message: "must NOT have additional properties" };
          if (vErrors === null) {
            vErrors = [err1];
          } else {
            vErrors.push(err1);
          }
          errors++;
        }
      }
      if (data.speed_mps !== void 0) {
        let data0 = data.speed_mps;
        if (!(typeof data0 == "number" && isFinite(data0))) {
          const err2 = { instancePath: instancePath + "/speed_mps", schemaPath: "#/$defs/number/type", keyword: "type", params: { type: "number" }, message: "must be number" };
          if (vErrors === null) {
            vErrors = [err2];
          } else {
            vErrors.push(err2);
          }
          errors++;
        }
      }
      if (data.attack_angle_deg !== void 0) {
        let data1 = data.attack_angle_deg;
        if (!(typeof data1 == "number" && isFinite(data1))) {
          const err3 = { instancePath: instancePath + "/attack_angle_deg", schemaPath: "#/$defs/number/type", keyword: "type", params: { type: "number" }, message: "must be number" };
          if (vErrors === null) {
            vErrors = [err3];
          } else {
            vErrors.push(err3);
          }
          errors++;
        }
      }
      if (data.path_deg !== void 0) {
        let data2 = data.path_deg;
        if (!(typeof data2 == "number" && isFinite(data2))) {
          const err4 = { instancePath: instancePath + "/path_deg", schemaPath: "#/$defs/number/type", keyword: "type", params: { type: "number" }, message: "must be number" };
          if (vErrors === null) {
            vErrors = [err4];
          } else {
            vErrors.push(err4);
          }
          errors++;
        }
      }
      if (data.face_angle_deg !== void 0) {
        let data3 = data.face_angle_deg;
        if (!(typeof data3 == "number" && isFinite(data3))) {
          const err5 = { instancePath: instancePath + "/face_angle_deg", schemaPath: "#/$defs/number/type", keyword: "type", params: { type: "number" }, message: "must be number" };
          if (vErrors === null) {
            vErrors = [err5];
          } else {
            vErrors.push(err5);
          }
          errors++;
        }
      }
      if (data.face_to_path_deg !== void 0) {
        let data4 = data.face_to_path_deg;
        if (!(typeof data4 == "number" && isFinite(data4))) {
          const err6 = { instancePath: instancePath + "/face_to_path_deg", schemaPath: "#/$defs/number/type", keyword: "type", params: { type: "number" }, message: "must be number" };
          if (vErrors === null) {
            vErrors = [err6];
          } else {
            vErrors.push(err6);
          }
          errors++;
        }
      }
      if (data.dynamic_loft_deg !== void 0) {
        let data5 = data.dynamic_loft_deg;
        if (!(typeof data5 == "number" && isFinite(data5))) {
          const err7 = { instancePath: instancePath + "/dynamic_loft_deg", schemaPath: "#/$defs/number/type", keyword: "type", params: { type: "number" }, message: "must be number" };
          if (vErrors === null) {
            vErrors = [err7];
          } else {
            vErrors.push(err7);
          }
          errors++;
        }
      }
      if (data.smash_factor !== void 0) {
        let data6 = data.smash_factor;
        if (!(typeof data6 == "number" && isFinite(data6))) {
          const err8 = { instancePath: instancePath + "/smash_factor", schemaPath: "#/$defs/number/type", keyword: "type", params: { type: "number" }, message: "must be number" };
          if (vErrors === null) {
            vErrors = [err8];
          } else {
            vErrors.push(err8);
          }
          errors++;
        }
      }
      if (data.low_point_distance_m !== void 0) {
        let data7 = data.low_point_distance_m;
        if (!(typeof data7 == "number" && isFinite(data7))) {
          const err9 = { instancePath: instancePath + "/low_point_distance_m", schemaPath: "#/$defs/number/type", keyword: "type", params: { type: "number" }, message: "must be number" };
          if (vErrors === null) {
            vErrors = [err9];
          } else {
            vErrors.push(err9);
          }
          errors++;
        }
      }
      if (data.low_point_height_m !== void 0) {
        let data8 = data.low_point_height_m;
        if (!(typeof data8 == "number" && isFinite(data8))) {
          const err10 = { instancePath: instancePath + "/low_point_height_m", schemaPath: "#/$defs/number/type", keyword: "type", params: { type: "number" }, message: "must be number" };
          if (vErrors === null) {
            vErrors = [err10];
          } else {
            vErrors.push(err10);
          }
          errors++;
        }
      }
      if (data.low_point_side_m !== void 0) {
        let data9 = data.low_point_side_m;
        if (!(typeof data9 == "number" && isFinite(data9))) {
          const err11 = { instancePath: instancePath + "/low_point_side_m", schemaPath: "#/$defs/number/type", keyword: "type", params: { type: "number" }, message: "must be number" };
          if (vErrors === null) {
            vErrors = [err11];
          } else {
            vErrors.push(err11);
          }
          errors++;
        }
      }
      if (data.impact_offset_m !== void 0) {
        let data10 = data.impact_offset_m;
        if (!(typeof data10 == "number" && isFinite(data10))) {
          const err12 = { instancePath: instancePath + "/impact_offset_m", schemaPath: "#/$defs/number/type", keyword: "type", params: { type: "number" }, message: "must be number" };
          if (vErrors === null) {
            vErrors = [err12];
          } else {
            vErrors.push(err12);
          }
          errors++;
        }
      }
      if (data.impact_height_m !== void 0) {
        let data11 = data.impact_height_m;
        if (!(typeof data11 == "number" && isFinite(data11))) {
          const err13 = { instancePath: instancePath + "/impact_height_m", schemaPath: "#/$defs/number/type", keyword: "type", params: { type: "number" }, message: "must be number" };
          if (vErrors === null) {
            vErrors = [err13];
          } else {
            vErrors.push(err13);
          }
          errors++;
        }
      }
    } else {
      const err14 = { instancePath, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" };
      if (vErrors === null) {
        vErrors = [err14];
      } else {
        vErrors.push(err14);
      }
      errors++;
    }
    validate25.errors = vErrors;
    return errors === 0;
  }
  validate25.evaluated = { "props": true, "dynamicProps": false, "dynamicItems": false };
  function validate27(data, { instancePath = "", parentData, parentDataProperty, rootData = data, dynamicAnchors = {} } = {}) {
    let vErrors = null;
    let errors = 0;
    const evaluated0 = validate27.evaluated;
    if (evaluated0.dynamicProps) {
      evaluated0.props = void 0;
    }
    if (evaluated0.dynamicItems) {
      evaluated0.items = void 0;
    }
    if (data && typeof data == "object" && !Array.isArray(data)) {
      if (Object.keys(data).length < 1) {
        const err0 = { instancePath, schemaPath: "#/minProperties", keyword: "minProperties", params: { limit: 1 }, message: "must NOT have fewer than 1 properties" };
        if (vErrors === null) {
          vErrors = [err0];
        } else {
          vErrors.push(err0);
        }
        errors++;
      }
      for (const key0 in data) {
        if (!(key0 === "carry_m" || key0 === "total_m" || key0 === "side_m" || key0 === "total_side_m" || key0 === "curve_m" || key0 === "apex_m" || key0 === "landing_angle_deg" || key0 === "flight_time_s")) {
          const err1 = { instancePath, schemaPath: "#/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: key0 }, message: "must NOT have additional properties" };
          if (vErrors === null) {
            vErrors = [err1];
          } else {
            vErrors.push(err1);
          }
          errors++;
        }
      }
      if (data.carry_m !== void 0) {
        let data0 = data.carry_m;
        if (!(typeof data0 == "number" && isFinite(data0))) {
          const err2 = { instancePath: instancePath + "/carry_m", schemaPath: "#/$defs/number/type", keyword: "type", params: { type: "number" }, message: "must be number" };
          if (vErrors === null) {
            vErrors = [err2];
          } else {
            vErrors.push(err2);
          }
          errors++;
        }
      }
      if (data.total_m !== void 0) {
        let data1 = data.total_m;
        if (!(typeof data1 == "number" && isFinite(data1))) {
          const err3 = { instancePath: instancePath + "/total_m", schemaPath: "#/$defs/number/type", keyword: "type", params: { type: "number" }, message: "must be number" };
          if (vErrors === null) {
            vErrors = [err3];
          } else {
            vErrors.push(err3);
          }
          errors++;
        }
      }
      if (data.side_m !== void 0) {
        let data2 = data.side_m;
        if (!(typeof data2 == "number" && isFinite(data2))) {
          const err4 = { instancePath: instancePath + "/side_m", schemaPath: "#/$defs/number/type", keyword: "type", params: { type: "number" }, message: "must be number" };
          if (vErrors === null) {
            vErrors = [err4];
          } else {
            vErrors.push(err4);
          }
          errors++;
        }
      }
      if (data.total_side_m !== void 0) {
        let data3 = data.total_side_m;
        if (!(typeof data3 == "number" && isFinite(data3))) {
          const err5 = { instancePath: instancePath + "/total_side_m", schemaPath: "#/$defs/number/type", keyword: "type", params: { type: "number" }, message: "must be number" };
          if (vErrors === null) {
            vErrors = [err5];
          } else {
            vErrors.push(err5);
          }
          errors++;
        }
      }
      if (data.curve_m !== void 0) {
        let data4 = data.curve_m;
        if (!(typeof data4 == "number" && isFinite(data4))) {
          const err6 = { instancePath: instancePath + "/curve_m", schemaPath: "#/$defs/number/type", keyword: "type", params: { type: "number" }, message: "must be number" };
          if (vErrors === null) {
            vErrors = [err6];
          } else {
            vErrors.push(err6);
          }
          errors++;
        }
      }
      if (data.apex_m !== void 0) {
        let data5 = data.apex_m;
        if (!(typeof data5 == "number" && isFinite(data5))) {
          const err7 = { instancePath: instancePath + "/apex_m", schemaPath: "#/$defs/number/type", keyword: "type", params: { type: "number" }, message: "must be number" };
          if (vErrors === null) {
            vErrors = [err7];
          } else {
            vErrors.push(err7);
          }
          errors++;
        }
      }
      if (data.landing_angle_deg !== void 0) {
        let data6 = data.landing_angle_deg;
        if (!(typeof data6 == "number" && isFinite(data6))) {
          const err8 = { instancePath: instancePath + "/landing_angle_deg", schemaPath: "#/$defs/number/type", keyword: "type", params: { type: "number" }, message: "must be number" };
          if (vErrors === null) {
            vErrors = [err8];
          } else {
            vErrors.push(err8);
          }
          errors++;
        }
      }
      if (data.flight_time_s !== void 0) {
        let data7 = data.flight_time_s;
        if (!(typeof data7 == "number" && isFinite(data7))) {
          const err9 = { instancePath: instancePath + "/flight_time_s", schemaPath: "#/$defs/number/type", keyword: "type", params: { type: "number" }, message: "must be number" };
          if (vErrors === null) {
            vErrors = [err9];
          } else {
            vErrors.push(err9);
          }
          errors++;
        }
      }
    } else {
      const err10 = { instancePath, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" };
      if (vErrors === null) {
        vErrors = [err10];
      } else {
        vErrors.push(err10);
      }
      errors++;
    }
    validate27.errors = vErrors;
    return errors === 0;
  }
  validate27.evaluated = { "props": true, "dynamicProps": false, "dynamicItems": false };
  function validate22(data, { instancePath = "", parentData, parentDataProperty, rootData = data, dynamicAnchors = {} } = {}) {
    let vErrors = null;
    let errors = 0;
    const evaluated0 = validate22.evaluated;
    if (evaluated0.dynamicProps) {
      evaluated0.props = void 0;
    }
    if (evaluated0.dynamicItems) {
      evaluated0.items = void 0;
    }
    if (data && typeof data == "object" && !Array.isArray(data)) {
      for (const key0 in data) {
        if (!(key0 === "played_at" || key0 === "club" || key0 === "club_raw" || key0 === "ball" || key0 === "club_delivery" || key0 === "flight" || key0 === "target" || key0 === "extra")) {
          const err0 = { instancePath, schemaPath: "#/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: key0 }, message: "must NOT have additional properties" };
          if (vErrors === null) {
            vErrors = [err0];
          } else {
            vErrors.push(err0);
          }
          errors++;
        }
      }
      if (data.played_at !== void 0) {
        let data0 = data.played_at;
        if (typeof data0 === "string") {
          if (!pattern6.test(data0)) {
            const err1 = { instancePath: instancePath + "/played_at", schemaPath: "#/$defs/time/pattern", keyword: "pattern", params: { pattern: "^[0-9]{4}-[0-9]{2}-[0-9]{2}T[0-9]{2}:[0-9]{2}:[0-9]{2}(\\.[0-9]{1,9})?(Z|[+-][0-9]{2}:[0-9]{2})$" }, message: 'must match pattern "^[0-9]{4}-[0-9]{2}-[0-9]{2}T[0-9]{2}:[0-9]{2}:[0-9]{2}(\\.[0-9]{1,9})?(Z|[+-][0-9]{2}:[0-9]{2})$"' };
            if (vErrors === null) {
              vErrors = [err1];
            } else {
              vErrors.push(err1);
            }
            errors++;
          }
          if (!formats0.validate(data0)) {
            const err2 = { instancePath: instancePath + "/played_at", schemaPath: "#/$defs/time/format", keyword: "format", params: { format: "date-time" }, message: 'must match format "date-time"' };
            if (vErrors === null) {
              vErrors = [err2];
            } else {
              vErrors.push(err2);
            }
            errors++;
          }
        } else {
          const err3 = { instancePath: instancePath + "/played_at", schemaPath: "#/$defs/time/type", keyword: "type", params: { type: "string" }, message: "must be string" };
          if (vErrors === null) {
            vErrors = [err3];
          } else {
            vErrors.push(err3);
          }
          errors++;
        }
      }
      if (data.club !== void 0) {
        let data1 = data.club;
        if (typeof data1 === "string") {
          if (func2(data1) > 40) {
            const err4 = { instancePath: instancePath + "/club", schemaPath: "#/$defs/club/maxLength", keyword: "maxLength", params: { limit: 40 }, message: "must NOT have more than 40 characters" };
            if (vErrors === null) {
              vErrors = [err4];
            } else {
              vErrors.push(err4);
            }
            errors++;
          }
          if (func2(data1) < 1) {
            const err5 = { instancePath: instancePath + "/club", schemaPath: "#/$defs/club/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" };
            if (vErrors === null) {
              vErrors = [err5];
            } else {
              vErrors.push(err5);
            }
            errors++;
          }
        } else {
          const err6 = { instancePath: instancePath + "/club", schemaPath: "#/$defs/club/type", keyword: "type", params: { type: "string" }, message: "must be string" };
          if (vErrors === null) {
            vErrors = [err6];
          } else {
            vErrors.push(err6);
          }
          errors++;
        }
      }
      if (data.club_raw !== void 0) {
        let data2 = data.club_raw;
        if (typeof data2 === "string") {
          if (func2(data2) > 100) {
            const err7 = { instancePath: instancePath + "/club_raw", schemaPath: "#/$defs/club_raw/maxLength", keyword: "maxLength", params: { limit: 100 }, message: "must NOT have more than 100 characters" };
            if (vErrors === null) {
              vErrors = [err7];
            } else {
              vErrors.push(err7);
            }
            errors++;
          }
          if (func2(data2) < 1) {
            const err8 = { instancePath: instancePath + "/club_raw", schemaPath: "#/$defs/club_raw/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" };
            if (vErrors === null) {
              vErrors = [err8];
            } else {
              vErrors.push(err8);
            }
            errors++;
          }
        } else {
          const err9 = { instancePath: instancePath + "/club_raw", schemaPath: "#/$defs/club_raw/type", keyword: "type", params: { type: "string" }, message: "must be string" };
          if (vErrors === null) {
            vErrors = [err9];
          } else {
            vErrors.push(err9);
          }
          errors++;
        }
      }
      if (data.ball !== void 0) {
        if (!validate23(data.ball, { instancePath: instancePath + "/ball", parentData: data, parentDataProperty: "ball", rootData, dynamicAnchors })) {
          vErrors = vErrors === null ? validate23.errors : vErrors.concat(validate23.errors);
          errors = vErrors.length;
        }
      }
      if (data.club_delivery !== void 0) {
        if (!validate25(data.club_delivery, { instancePath: instancePath + "/club_delivery", parentData: data, parentDataProperty: "club_delivery", rootData, dynamicAnchors })) {
          vErrors = vErrors === null ? validate25.errors : vErrors.concat(validate25.errors);
          errors = vErrors.length;
        }
      }
      if (data.flight !== void 0) {
        if (!validate27(data.flight, { instancePath: instancePath + "/flight", parentData: data, parentDataProperty: "flight", rootData, dynamicAnchors })) {
          vErrors = vErrors === null ? validate27.errors : vErrors.concat(validate27.errors);
          errors = vErrors.length;
        }
      }
      if (data.target !== void 0) {
        let data6 = data.target;
        if (data6 && typeof data6 == "object" && !Array.isArray(data6)) {
          if (Object.keys(data6).length < 1) {
            const err10 = { instancePath: instancePath + "/target", schemaPath: "#/properties/target/minProperties", keyword: "minProperties", params: { limit: 1 }, message: "must NOT have fewer than 1 properties" };
            if (vErrors === null) {
              vErrors = [err10];
            } else {
              vErrors.push(err10);
            }
            errors++;
          }
          for (const key1 in data6) {
            if (!(key1 === "distance_m")) {
              const err11 = { instancePath: instancePath + "/target", schemaPath: "#/properties/target/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: key1 }, message: "must NOT have additional properties" };
              if (vErrors === null) {
                vErrors = [err11];
              } else {
                vErrors.push(err11);
              }
              errors++;
            }
          }
          if (data6.distance_m !== void 0) {
            let data7 = data6.distance_m;
            if (!(typeof data7 == "number" && isFinite(data7))) {
              const err12 = { instancePath: instancePath + "/target/distance_m", schemaPath: "#/$defs/number/type", keyword: "type", params: { type: "number" }, message: "must be number" };
              if (vErrors === null) {
                vErrors = [err12];
              } else {
                vErrors.push(err12);
              }
              errors++;
            }
          }
        } else {
          const err13 = { instancePath: instancePath + "/target", schemaPath: "#/properties/target/type", keyword: "type", params: { type: "object" }, message: "must be object" };
          if (vErrors === null) {
            vErrors = [err13];
          } else {
            vErrors.push(err13);
          }
          errors++;
        }
      }
      if (data.extra !== void 0) {
        let data8 = data.extra;
        if (!(data8 && typeof data8 == "object" && !Array.isArray(data8))) {
          const err14 = { instancePath: instancePath + "/extra", schemaPath: "#/$defs/extra/type", keyword: "type", params: { type: "object" }, message: "must be object" };
          if (vErrors === null) {
            vErrors = [err14];
          } else {
            vErrors.push(err14);
          }
          errors++;
        }
      }
    } else {
      const err15 = { instancePath, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" };
      if (vErrors === null) {
        vErrors = [err15];
      } else {
        vErrors.push(err15);
      }
      errors++;
    }
    validate22.errors = vErrors;
    return errors === 0;
  }
  validate22.evaluated = { "props": true, "dynamicProps": false, "dynamicItems": false };
  function validate21(data, { instancePath = "", parentData, parentDataProperty, rootData = data, dynamicAnchors = {} } = {}) {
    let vErrors = null;
    let errors = 0;
    const evaluated0 = validate21.evaluated;
    if (evaluated0.dynamicProps) {
      evaluated0.props = void 0;
    }
    if (evaluated0.dynamicItems) {
      evaluated0.items = void 0;
    }
    if (data && typeof data == "object" && !Array.isArray(data)) {
      if (data.external_id === void 0) {
        const err0 = { instancePath, schemaPath: "#/required", keyword: "required", params: { missingProperty: "external_id" }, message: "must have required property 'external_id'" };
        if (vErrors === null) {
          vErrors = [err0];
        } else {
          vErrors.push(err0);
        }
        errors++;
      }
      if (data.kind === void 0) {
        const err1 = { instancePath, schemaPath: "#/required", keyword: "required", params: { missingProperty: "kind" }, message: "must have required property 'kind'" };
        if (vErrors === null) {
          vErrors = [err1];
        } else {
          vErrors.push(err1);
        }
        errors++;
      }
      if (data.shots === void 0) {
        const err2 = { instancePath, schemaPath: "#/required", keyword: "required", params: { missingProperty: "shots" }, message: "must have required property 'shots'" };
        if (vErrors === null) {
          vErrors = [err2];
        } else {
          vErrors.push(err2);
        }
        errors++;
      }
      for (const key0 in data) {
        if (!func1.call(schema34.properties, key0)) {
          const err3 = { instancePath, schemaPath: "#/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: key0 }, message: "must NOT have additional properties" };
          if (vErrors === null) {
            vErrors = [err3];
          } else {
            vErrors.push(err3);
          }
          errors++;
        }
      }
      if (data.external_id !== void 0) {
        let data0 = data.external_id;
        if (typeof data0 === "string") {
          if (func2(data0) > 400) {
            const err4 = { instancePath: instancePath + "/external_id", schemaPath: "#/$defs/id/maxLength", keyword: "maxLength", params: { limit: 400 }, message: "must NOT have more than 400 characters" };
            if (vErrors === null) {
              vErrors = [err4];
            } else {
              vErrors.push(err4);
            }
            errors++;
          }
          if (func2(data0) < 1) {
            const err5 = { instancePath: instancePath + "/external_id", schemaPath: "#/$defs/id/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" };
            if (vErrors === null) {
              vErrors = [err5];
            } else {
              vErrors.push(err5);
            }
            errors++;
          }
        } else {
          const err6 = { instancePath: instancePath + "/external_id", schemaPath: "#/$defs/id/type", keyword: "type", params: { type: "string" }, message: "must be string" };
          if (vErrors === null) {
            vErrors = [err6];
          } else {
            vErrors.push(err6);
          }
          errors++;
        }
      }
      if (data.started_at !== void 0) {
        let data1 = data.started_at;
        if (typeof data1 === "string") {
          if (!pattern6.test(data1)) {
            const err7 = { instancePath: instancePath + "/started_at", schemaPath: "#/$defs/time/pattern", keyword: "pattern", params: { pattern: "^[0-9]{4}-[0-9]{2}-[0-9]{2}T[0-9]{2}:[0-9]{2}:[0-9]{2}(\\.[0-9]{1,9})?(Z|[+-][0-9]{2}:[0-9]{2})$" }, message: 'must match pattern "^[0-9]{4}-[0-9]{2}-[0-9]{2}T[0-9]{2}:[0-9]{2}:[0-9]{2}(\\.[0-9]{1,9})?(Z|[+-][0-9]{2}:[0-9]{2})$"' };
            if (vErrors === null) {
              vErrors = [err7];
            } else {
              vErrors.push(err7);
            }
            errors++;
          }
          if (!formats0.validate(data1)) {
            const err8 = { instancePath: instancePath + "/started_at", schemaPath: "#/$defs/time/format", keyword: "format", params: { format: "date-time" }, message: 'must match format "date-time"' };
            if (vErrors === null) {
              vErrors = [err8];
            } else {
              vErrors.push(err8);
            }
            errors++;
          }
        } else {
          const err9 = { instancePath: instancePath + "/started_at", schemaPath: "#/$defs/time/type", keyword: "type", params: { type: "string" }, message: "must be string" };
          if (vErrors === null) {
            vErrors = [err9];
          } else {
            vErrors.push(err9);
          }
          errors++;
        }
      }
      if (data.kind !== void 0) {
        let data2 = data.kind;
        if (!(data2 === "range" || data2 === "simulator" || data2 === "shot_analysis" || data2 === "map_my_bag" || data2 === "combine" || data2 === "find_my_distance" || data2 === "virtual_range" || data2 === "course_practice" || data2 === "other")) {
          const err10 = { instancePath: instancePath + "/kind", schemaPath: "#/properties/kind/enum", keyword: "enum", params: { allowedValues: schema34.properties.kind.enum }, message: "must be equal to one of the allowed values" };
          if (vErrors === null) {
            vErrors = [err10];
          } else {
            vErrors.push(err10);
          }
          errors++;
        }
      }
      if (data.kind_raw !== void 0) {
        let data3 = data.kind_raw;
        if (typeof data3 === "string") {
          if (func2(data3) > 100) {
            const err11 = { instancePath: instancePath + "/kind_raw", schemaPath: "#/properties/kind_raw/maxLength", keyword: "maxLength", params: { limit: 100 }, message: "must NOT have more than 100 characters" };
            if (vErrors === null) {
              vErrors = [err11];
            } else {
              vErrors.push(err11);
            }
            errors++;
          }
          if (func2(data3) < 1) {
            const err12 = { instancePath: instancePath + "/kind_raw", schemaPath: "#/properties/kind_raw/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" };
            if (vErrors === null) {
              vErrors = [err12];
            } else {
              vErrors.push(err12);
            }
            errors++;
          }
        } else {
          const err13 = { instancePath: instancePath + "/kind_raw", schemaPath: "#/properties/kind_raw/type", keyword: "type", params: { type: "string" }, message: "must be string" };
          if (vErrors === null) {
            vErrors = [err13];
          } else {
            vErrors.push(err13);
          }
          errors++;
        }
      }
      if (data.location !== void 0) {
        let data4 = data.location;
        if (data4 && typeof data4 == "object" && !Array.isArray(data4)) {
          if (Object.keys(data4).length < 1) {
            const err14 = { instancePath: instancePath + "/location", schemaPath: "#/properties/location/minProperties", keyword: "minProperties", params: { limit: 1 }, message: "must NOT have fewer than 1 properties" };
            if (vErrors === null) {
              vErrors = [err14];
            } else {
              vErrors.push(err14);
            }
            errors++;
          }
          for (const key1 in data4) {
            if (!(key1 === "name" || key1 === "facility")) {
              const err15 = { instancePath: instancePath + "/location", schemaPath: "#/properties/location/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: key1 }, message: "must NOT have additional properties" };
              if (vErrors === null) {
                vErrors = [err15];
              } else {
                vErrors.push(err15);
              }
              errors++;
            }
          }
          if (data4.name !== void 0) {
            let data5 = data4.name;
            if (typeof data5 === "string") {
              if (func2(data5) > 200) {
                const err16 = { instancePath: instancePath + "/location/name", schemaPath: "#/properties/location/properties/name/maxLength", keyword: "maxLength", params: { limit: 200 }, message: "must NOT have more than 200 characters" };
                if (vErrors === null) {
                  vErrors = [err16];
                } else {
                  vErrors.push(err16);
                }
                errors++;
              }
              if (func2(data5) < 1) {
                const err17 = { instancePath: instancePath + "/location/name", schemaPath: "#/properties/location/properties/name/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" };
                if (vErrors === null) {
                  vErrors = [err17];
                } else {
                  vErrors.push(err17);
                }
                errors++;
              }
            } else {
              const err18 = { instancePath: instancePath + "/location/name", schemaPath: "#/properties/location/properties/name/type", keyword: "type", params: { type: "string" }, message: "must be string" };
              if (vErrors === null) {
                vErrors = [err18];
              } else {
                vErrors.push(err18);
              }
              errors++;
            }
          }
          if (data4.facility !== void 0) {
            let data6 = data4.facility;
            if (typeof data6 === "string") {
              if (func2(data6) > 200) {
                const err19 = { instancePath: instancePath + "/location/facility", schemaPath: "#/properties/location/properties/facility/maxLength", keyword: "maxLength", params: { limit: 200 }, message: "must NOT have more than 200 characters" };
                if (vErrors === null) {
                  vErrors = [err19];
                } else {
                  vErrors.push(err19);
                }
                errors++;
              }
              if (func2(data6) < 1) {
                const err20 = { instancePath: instancePath + "/location/facility", schemaPath: "#/properties/location/properties/facility/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" };
                if (vErrors === null) {
                  vErrors = [err20];
                } else {
                  vErrors.push(err20);
                }
                errors++;
              }
            } else {
              const err21 = { instancePath: instancePath + "/location/facility", schemaPath: "#/properties/location/properties/facility/type", keyword: "type", params: { type: "string" }, message: "must be string" };
              if (vErrors === null) {
                vErrors = [err21];
              } else {
                vErrors.push(err21);
              }
              errors++;
            }
          }
        } else {
          const err22 = { instancePath: instancePath + "/location", schemaPath: "#/properties/location/type", keyword: "type", params: { type: "object" }, message: "must be object" };
          if (vErrors === null) {
            vErrors = [err22];
          } else {
            vErrors.push(err22);
          }
          errors++;
        }
      }
      if (data.device !== void 0) {
        let data7 = data.device;
        if (data7 && typeof data7 == "object" && !Array.isArray(data7)) {
          if (data7.maker === void 0) {
            const err23 = { instancePath: instancePath + "/device", schemaPath: "#/properties/device/required", keyword: "required", params: { missingProperty: "maker" }, message: "must have required property 'maker'" };
            if (vErrors === null) {
              vErrors = [err23];
            } else {
              vErrors.push(err23);
            }
            errors++;
          }
          for (const key2 in data7) {
            if (!(key2 === "maker" || key2 === "model")) {
              const err24 = { instancePath: instancePath + "/device", schemaPath: "#/properties/device/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: key2 }, message: "must NOT have additional properties" };
              if (vErrors === null) {
                vErrors = [err24];
              } else {
                vErrors.push(err24);
              }
              errors++;
            }
          }
          if (data7.maker !== void 0) {
            let data8 = data7.maker;
            if (typeof data8 === "string") {
              if (!pattern4.test(data8)) {
                const err25 = { instancePath: instancePath + "/device/maker", schemaPath: "#/$defs/slug/pattern", keyword: "pattern", params: { pattern: "^[a-z][a-z0-9_-]{1,39}$" }, message: 'must match pattern "^[a-z][a-z0-9_-]{1,39}$"' };
                if (vErrors === null) {
                  vErrors = [err25];
                } else {
                  vErrors.push(err25);
                }
                errors++;
              }
            } else {
              const err26 = { instancePath: instancePath + "/device/maker", schemaPath: "#/$defs/slug/type", keyword: "type", params: { type: "string" }, message: "must be string" };
              if (vErrors === null) {
                vErrors = [err26];
              } else {
                vErrors.push(err26);
              }
              errors++;
            }
          }
          if (data7.model !== void 0) {
            let data9 = data7.model;
            if (typeof data9 === "string") {
              if (func2(data9) > 100) {
                const err27 = { instancePath: instancePath + "/device/model", schemaPath: "#/properties/device/properties/model/maxLength", keyword: "maxLength", params: { limit: 100 }, message: "must NOT have more than 100 characters" };
                if (vErrors === null) {
                  vErrors = [err27];
                } else {
                  vErrors.push(err27);
                }
                errors++;
              }
              if (func2(data9) < 1) {
                const err28 = { instancePath: instancePath + "/device/model", schemaPath: "#/properties/device/properties/model/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" };
                if (vErrors === null) {
                  vErrors = [err28];
                } else {
                  vErrors.push(err28);
                }
                errors++;
              }
            } else {
              const err29 = { instancePath: instancePath + "/device/model", schemaPath: "#/properties/device/properties/model/type", keyword: "type", params: { type: "string" }, message: "must be string" };
              if (vErrors === null) {
                vErrors = [err29];
              } else {
                vErrors.push(err29);
              }
              errors++;
            }
          }
        } else {
          const err30 = { instancePath: instancePath + "/device", schemaPath: "#/properties/device/type", keyword: "type", params: { type: "object" }, message: "must be object" };
          if (vErrors === null) {
            vErrors = [err30];
          } else {
            vErrors.push(err30);
          }
          errors++;
        }
      }
      if (data.listed_shots !== void 0) {
        let data10 = data.listed_shots;
        if (!(typeof data10 == "number" && (!(data10 % 1) && !isNaN(data10)) && isFinite(data10))) {
          const err31 = { instancePath: instancePath + "/listed_shots", schemaPath: "#/properties/listed_shots/type", keyword: "type", params: { type: "integer" }, message: "must be integer" };
          if (vErrors === null) {
            vErrors = [err31];
          } else {
            vErrors.push(err31);
          }
          errors++;
        }
        if (typeof data10 == "number" && isFinite(data10)) {
          if (data10 < 0 || isNaN(data10)) {
            const err32 = { instancePath: instancePath + "/listed_shots", schemaPath: "#/properties/listed_shots/minimum", keyword: "minimum", params: { comparison: ">=", limit: 0 }, message: "must be >= 0" };
            if (vErrors === null) {
              vErrors = [err32];
            } else {
              vErrors.push(err32);
            }
            errors++;
          }
        }
      }
      if (data.shots !== void 0) {
        let data11 = data.shots;
        if (Array.isArray(data11)) {
          const len0 = data11.length;
          for (let i0 = 0; i0 < len0; i0++) {
            if (!validate22(data11[i0], { instancePath: instancePath + "/shots/" + i0, parentData: data11, parentDataProperty: i0, rootData, dynamicAnchors })) {
              vErrors = vErrors === null ? validate22.errors : vErrors.concat(validate22.errors);
              errors = vErrors.length;
            }
          }
        } else {
          const err33 = { instancePath: instancePath + "/shots", schemaPath: "#/properties/shots/type", keyword: "type", params: { type: "array" }, message: "must be array" };
          if (vErrors === null) {
            vErrors = [err33];
          } else {
            vErrors.push(err33);
          }
          errors++;
        }
      }
      if (data.extra !== void 0) {
        let data13 = data.extra;
        if (!(data13 && typeof data13 == "object" && !Array.isArray(data13))) {
          const err34 = { instancePath: instancePath + "/extra", schemaPath: "#/$defs/extra/type", keyword: "type", params: { type: "object" }, message: "must be object" };
          if (vErrors === null) {
            vErrors = [err34];
          } else {
            vErrors.push(err34);
          }
          errors++;
        }
      }
    } else {
      const err35 = { instancePath, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" };
      if (vErrors === null) {
        vErrors = [err35];
      } else {
        vErrors.push(err35);
      }
      errors++;
    }
    validate21.errors = vErrors;
    return errors === 0;
  }
  validate21.evaluated = { "props": true, "dynamicProps": false, "dynamicItems": false };
  var schema73 = { "type": "object", "additionalProperties": false, "required": ["external_id"], "properties": { "external_id": { "$ref": "#/$defs/id" }, "kind": { "enum": ["simulator", "course"] }, "played_at": { "$ref": "#/$defs/time" }, "course": { "type": "object", "additionalProperties": false, "required": ["name"], "properties": { "name": { "type": "string", "minLength": 1, "maxLength": 200 } } }, "tee": { "type": "object", "additionalProperties": false, "required": ["name"], "properties": { "name": { "type": "string", "minLength": 1, "maxLength": 100 } } }, "holes_played": { "type": "integer" }, "par": { "type": "integer" }, "gross_score": { "type": "integer" }, "to_par": { "type": "integer" }, "stats": { "type": "object", "additionalProperties": false, "minProperties": 1, "properties": { "putts": { "type": "integer" }, "greens_in_regulation": { "type": "integer" }, "fairways_hit": { "type": "integer" }, "fairways_left": { "type": "integer" }, "fairways_right": { "type": "integer" }, "drive_average_m": { "$ref": "#/$defs/number" }, "mulligans": { "type": "integer", "minimum": 0, "description": "Since 1.59.0: shots taken again over the round (mulligans), counted in no score and not among the shots." } } }, "holes": { "type": "array", "items": { "type": "object", "additionalProperties": false, "required": ["number"], "properties": { "number": { "type": "integer", "minimum": 1, "maximum": 36 }, "par": { "type": "integer" }, "score": { "type": "integer" }, "putts": { "type": "integer" }, "gir": { "type": "boolean" }, "mulligans": { "type": "integer", "minimum": 0, "description": "Since 1.59.0: shots taken again on this hole (mulligans), counted in no score and not among the shots." } } } }, "shots": { "type": "array", "description": "Each shot of the round. Absent: not fetched (yet). Empty: the provider has none.", "items": { "$ref": "#/$defs/round_shot" } }, "shots_measured": { "const": true, "description": "The shots were asked for with their ball and club data (1.4.0): a shot without them has none at the provider. Absent: they weren't asked for." }, "extra": { "$ref": "#/$defs/extra" } } };
  var schema77 = { "type": "object", "additionalProperties": false, "required": ["hole", "number"], "properties": { "hole": { "type": "integer", "minimum": 1, "maximum": 36 }, "number": { "type": "integer", "minimum": 1, "maximum": 30 }, "club": { "$ref": "#/$defs/club" }, "club_raw": { "$ref": "#/$defs/club_raw" }, "lie_before": { "type": "string", "minLength": 1, "maxLength": 40 }, "lie_after": { "type": "string", "minLength": 1, "maxLength": 40 }, "result": { "type": "string", "minLength": 1, "maxLength": 40 }, "penalty_strokes": { "type": "integer", "minimum": 0, "maximum": 5 }, "to_pin_before_m": { "$ref": "#/$defs/distance" }, "to_pin_after_m": { "$ref": "#/$defs/distance" }, "rest_side_m": { "type": "number", "minimum": -1e3, "maximum": 1e3 }, "rest_long_m": { "type": "number", "minimum": -1e3, "maximum": 1e3 }, "target_m": { "$ref": "#/$defs/distance" }, "carry_m": { "$ref": "#/$defs/distance" }, "total_m": { "$ref": "#/$defs/distance" }, "ball": { "$ref": "#/$defs/ball" }, "club_delivery": { "$ref": "#/$defs/club_delivery" }, "flight": { "$ref": "#/$defs/flight", "description": "Carry and total stay the round shot's own carry_m and total_m." }, "extra": { "$ref": "#/$defs/extra" } } };
  function validate32(data, { instancePath = "", parentData, parentDataProperty, rootData = data, dynamicAnchors = {} } = {}) {
    let vErrors = null;
    let errors = 0;
    const evaluated0 = validate32.evaluated;
    if (evaluated0.dynamicProps) {
      evaluated0.props = void 0;
    }
    if (evaluated0.dynamicItems) {
      evaluated0.items = void 0;
    }
    if (data && typeof data == "object" && !Array.isArray(data)) {
      if (data.hole === void 0) {
        const err0 = { instancePath, schemaPath: "#/required", keyword: "required", params: { missingProperty: "hole" }, message: "must have required property 'hole'" };
        if (vErrors === null) {
          vErrors = [err0];
        } else {
          vErrors.push(err0);
        }
        errors++;
      }
      if (data.number === void 0) {
        const err1 = { instancePath, schemaPath: "#/required", keyword: "required", params: { missingProperty: "number" }, message: "must have required property 'number'" };
        if (vErrors === null) {
          vErrors = [err1];
        } else {
          vErrors.push(err1);
        }
        errors++;
      }
      for (const key0 in data) {
        if (!func1.call(schema77.properties, key0)) {
          const err2 = { instancePath, schemaPath: "#/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: key0 }, message: "must NOT have additional properties" };
          if (vErrors === null) {
            vErrors = [err2];
          } else {
            vErrors.push(err2);
          }
          errors++;
        }
      }
      if (data.hole !== void 0) {
        let data0 = data.hole;
        if (!(typeof data0 == "number" && (!(data0 % 1) && !isNaN(data0)) && isFinite(data0))) {
          const err3 = { instancePath: instancePath + "/hole", schemaPath: "#/properties/hole/type", keyword: "type", params: { type: "integer" }, message: "must be integer" };
          if (vErrors === null) {
            vErrors = [err3];
          } else {
            vErrors.push(err3);
          }
          errors++;
        }
        if (typeof data0 == "number" && isFinite(data0)) {
          if (data0 > 36 || isNaN(data0)) {
            const err4 = { instancePath: instancePath + "/hole", schemaPath: "#/properties/hole/maximum", keyword: "maximum", params: { comparison: "<=", limit: 36 }, message: "must be <= 36" };
            if (vErrors === null) {
              vErrors = [err4];
            } else {
              vErrors.push(err4);
            }
            errors++;
          }
          if (data0 < 1 || isNaN(data0)) {
            const err5 = { instancePath: instancePath + "/hole", schemaPath: "#/properties/hole/minimum", keyword: "minimum", params: { comparison: ">=", limit: 1 }, message: "must be >= 1" };
            if (vErrors === null) {
              vErrors = [err5];
            } else {
              vErrors.push(err5);
            }
            errors++;
          }
        }
      }
      if (data.number !== void 0) {
        let data1 = data.number;
        if (!(typeof data1 == "number" && (!(data1 % 1) && !isNaN(data1)) && isFinite(data1))) {
          const err6 = { instancePath: instancePath + "/number", schemaPath: "#/properties/number/type", keyword: "type", params: { type: "integer" }, message: "must be integer" };
          if (vErrors === null) {
            vErrors = [err6];
          } else {
            vErrors.push(err6);
          }
          errors++;
        }
        if (typeof data1 == "number" && isFinite(data1)) {
          if (data1 > 30 || isNaN(data1)) {
            const err7 = { instancePath: instancePath + "/number", schemaPath: "#/properties/number/maximum", keyword: "maximum", params: { comparison: "<=", limit: 30 }, message: "must be <= 30" };
            if (vErrors === null) {
              vErrors = [err7];
            } else {
              vErrors.push(err7);
            }
            errors++;
          }
          if (data1 < 1 || isNaN(data1)) {
            const err8 = { instancePath: instancePath + "/number", schemaPath: "#/properties/number/minimum", keyword: "minimum", params: { comparison: ">=", limit: 1 }, message: "must be >= 1" };
            if (vErrors === null) {
              vErrors = [err8];
            } else {
              vErrors.push(err8);
            }
            errors++;
          }
        }
      }
      if (data.club !== void 0) {
        let data2 = data.club;
        if (typeof data2 === "string") {
          if (func2(data2) > 40) {
            const err9 = { instancePath: instancePath + "/club", schemaPath: "#/$defs/club/maxLength", keyword: "maxLength", params: { limit: 40 }, message: "must NOT have more than 40 characters" };
            if (vErrors === null) {
              vErrors = [err9];
            } else {
              vErrors.push(err9);
            }
            errors++;
          }
          if (func2(data2) < 1) {
            const err10 = { instancePath: instancePath + "/club", schemaPath: "#/$defs/club/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" };
            if (vErrors === null) {
              vErrors = [err10];
            } else {
              vErrors.push(err10);
            }
            errors++;
          }
        } else {
          const err11 = { instancePath: instancePath + "/club", schemaPath: "#/$defs/club/type", keyword: "type", params: { type: "string" }, message: "must be string" };
          if (vErrors === null) {
            vErrors = [err11];
          } else {
            vErrors.push(err11);
          }
          errors++;
        }
      }
      if (data.club_raw !== void 0) {
        let data3 = data.club_raw;
        if (typeof data3 === "string") {
          if (func2(data3) > 100) {
            const err12 = { instancePath: instancePath + "/club_raw", schemaPath: "#/$defs/club_raw/maxLength", keyword: "maxLength", params: { limit: 100 }, message: "must NOT have more than 100 characters" };
            if (vErrors === null) {
              vErrors = [err12];
            } else {
              vErrors.push(err12);
            }
            errors++;
          }
          if (func2(data3) < 1) {
            const err13 = { instancePath: instancePath + "/club_raw", schemaPath: "#/$defs/club_raw/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" };
            if (vErrors === null) {
              vErrors = [err13];
            } else {
              vErrors.push(err13);
            }
            errors++;
          }
        } else {
          const err14 = { instancePath: instancePath + "/club_raw", schemaPath: "#/$defs/club_raw/type", keyword: "type", params: { type: "string" }, message: "must be string" };
          if (vErrors === null) {
            vErrors = [err14];
          } else {
            vErrors.push(err14);
          }
          errors++;
        }
      }
      if (data.lie_before !== void 0) {
        let data4 = data.lie_before;
        if (typeof data4 === "string") {
          if (func2(data4) > 40) {
            const err15 = { instancePath: instancePath + "/lie_before", schemaPath: "#/properties/lie_before/maxLength", keyword: "maxLength", params: { limit: 40 }, message: "must NOT have more than 40 characters" };
            if (vErrors === null) {
              vErrors = [err15];
            } else {
              vErrors.push(err15);
            }
            errors++;
          }
          if (func2(data4) < 1) {
            const err16 = { instancePath: instancePath + "/lie_before", schemaPath: "#/properties/lie_before/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" };
            if (vErrors === null) {
              vErrors = [err16];
            } else {
              vErrors.push(err16);
            }
            errors++;
          }
        } else {
          const err17 = { instancePath: instancePath + "/lie_before", schemaPath: "#/properties/lie_before/type", keyword: "type", params: { type: "string" }, message: "must be string" };
          if (vErrors === null) {
            vErrors = [err17];
          } else {
            vErrors.push(err17);
          }
          errors++;
        }
      }
      if (data.lie_after !== void 0) {
        let data5 = data.lie_after;
        if (typeof data5 === "string") {
          if (func2(data5) > 40) {
            const err18 = { instancePath: instancePath + "/lie_after", schemaPath: "#/properties/lie_after/maxLength", keyword: "maxLength", params: { limit: 40 }, message: "must NOT have more than 40 characters" };
            if (vErrors === null) {
              vErrors = [err18];
            } else {
              vErrors.push(err18);
            }
            errors++;
          }
          if (func2(data5) < 1) {
            const err19 = { instancePath: instancePath + "/lie_after", schemaPath: "#/properties/lie_after/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" };
            if (vErrors === null) {
              vErrors = [err19];
            } else {
              vErrors.push(err19);
            }
            errors++;
          }
        } else {
          const err20 = { instancePath: instancePath + "/lie_after", schemaPath: "#/properties/lie_after/type", keyword: "type", params: { type: "string" }, message: "must be string" };
          if (vErrors === null) {
            vErrors = [err20];
          } else {
            vErrors.push(err20);
          }
          errors++;
        }
      }
      if (data.result !== void 0) {
        let data6 = data.result;
        if (typeof data6 === "string") {
          if (func2(data6) > 40) {
            const err21 = { instancePath: instancePath + "/result", schemaPath: "#/properties/result/maxLength", keyword: "maxLength", params: { limit: 40 }, message: "must NOT have more than 40 characters" };
            if (vErrors === null) {
              vErrors = [err21];
            } else {
              vErrors.push(err21);
            }
            errors++;
          }
          if (func2(data6) < 1) {
            const err22 = { instancePath: instancePath + "/result", schemaPath: "#/properties/result/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" };
            if (vErrors === null) {
              vErrors = [err22];
            } else {
              vErrors.push(err22);
            }
            errors++;
          }
        } else {
          const err23 = { instancePath: instancePath + "/result", schemaPath: "#/properties/result/type", keyword: "type", params: { type: "string" }, message: "must be string" };
          if (vErrors === null) {
            vErrors = [err23];
          } else {
            vErrors.push(err23);
          }
          errors++;
        }
      }
      if (data.penalty_strokes !== void 0) {
        let data7 = data.penalty_strokes;
        if (!(typeof data7 == "number" && (!(data7 % 1) && !isNaN(data7)) && isFinite(data7))) {
          const err24 = { instancePath: instancePath + "/penalty_strokes", schemaPath: "#/properties/penalty_strokes/type", keyword: "type", params: { type: "integer" }, message: "must be integer" };
          if (vErrors === null) {
            vErrors = [err24];
          } else {
            vErrors.push(err24);
          }
          errors++;
        }
        if (typeof data7 == "number" && isFinite(data7)) {
          if (data7 > 5 || isNaN(data7)) {
            const err25 = { instancePath: instancePath + "/penalty_strokes", schemaPath: "#/properties/penalty_strokes/maximum", keyword: "maximum", params: { comparison: "<=", limit: 5 }, message: "must be <= 5" };
            if (vErrors === null) {
              vErrors = [err25];
            } else {
              vErrors.push(err25);
            }
            errors++;
          }
          if (data7 < 0 || isNaN(data7)) {
            const err26 = { instancePath: instancePath + "/penalty_strokes", schemaPath: "#/properties/penalty_strokes/minimum", keyword: "minimum", params: { comparison: ">=", limit: 0 }, message: "must be >= 0" };
            if (vErrors === null) {
              vErrors = [err26];
            } else {
              vErrors.push(err26);
            }
            errors++;
          }
        }
      }
      if (data.to_pin_before_m !== void 0) {
        let data8 = data.to_pin_before_m;
        if (typeof data8 == "number" && isFinite(data8)) {
          if (data8 > 1e3 || isNaN(data8)) {
            const err27 = { instancePath: instancePath + "/to_pin_before_m", schemaPath: "#/$defs/distance/maximum", keyword: "maximum", params: { comparison: "<=", limit: 1e3 }, message: "must be <= 1000" };
            if (vErrors === null) {
              vErrors = [err27];
            } else {
              vErrors.push(err27);
            }
            errors++;
          }
          if (data8 < 0 || isNaN(data8)) {
            const err28 = { instancePath: instancePath + "/to_pin_before_m", schemaPath: "#/$defs/distance/minimum", keyword: "minimum", params: { comparison: ">=", limit: 0 }, message: "must be >= 0" };
            if (vErrors === null) {
              vErrors = [err28];
            } else {
              vErrors.push(err28);
            }
            errors++;
          }
        } else {
          const err29 = { instancePath: instancePath + "/to_pin_before_m", schemaPath: "#/$defs/distance/type", keyword: "type", params: { type: "number" }, message: "must be number" };
          if (vErrors === null) {
            vErrors = [err29];
          } else {
            vErrors.push(err29);
          }
          errors++;
        }
      }
      if (data.to_pin_after_m !== void 0) {
        let data9 = data.to_pin_after_m;
        if (typeof data9 == "number" && isFinite(data9)) {
          if (data9 > 1e3 || isNaN(data9)) {
            const err30 = { instancePath: instancePath + "/to_pin_after_m", schemaPath: "#/$defs/distance/maximum", keyword: "maximum", params: { comparison: "<=", limit: 1e3 }, message: "must be <= 1000" };
            if (vErrors === null) {
              vErrors = [err30];
            } else {
              vErrors.push(err30);
            }
            errors++;
          }
          if (data9 < 0 || isNaN(data9)) {
            const err31 = { instancePath: instancePath + "/to_pin_after_m", schemaPath: "#/$defs/distance/minimum", keyword: "minimum", params: { comparison: ">=", limit: 0 }, message: "must be >= 0" };
            if (vErrors === null) {
              vErrors = [err31];
            } else {
              vErrors.push(err31);
            }
            errors++;
          }
        } else {
          const err32 = { instancePath: instancePath + "/to_pin_after_m", schemaPath: "#/$defs/distance/type", keyword: "type", params: { type: "number" }, message: "must be number" };
          if (vErrors === null) {
            vErrors = [err32];
          } else {
            vErrors.push(err32);
          }
          errors++;
        }
      }
      if (data.rest_side_m !== void 0) {
        let data10 = data.rest_side_m;
        if (typeof data10 == "number" && isFinite(data10)) {
          if (data10 > 1e3 || isNaN(data10)) {
            const err33 = { instancePath: instancePath + "/rest_side_m", schemaPath: "#/properties/rest_side_m/maximum", keyword: "maximum", params: { comparison: "<=", limit: 1e3 }, message: "must be <= 1000" };
            if (vErrors === null) {
              vErrors = [err33];
            } else {
              vErrors.push(err33);
            }
            errors++;
          }
          if (data10 < -1e3 || isNaN(data10)) {
            const err34 = { instancePath: instancePath + "/rest_side_m", schemaPath: "#/properties/rest_side_m/minimum", keyword: "minimum", params: { comparison: ">=", limit: -1e3 }, message: "must be >= -1000" };
            if (vErrors === null) {
              vErrors = [err34];
            } else {
              vErrors.push(err34);
            }
            errors++;
          }
        } else {
          const err35 = { instancePath: instancePath + "/rest_side_m", schemaPath: "#/properties/rest_side_m/type", keyword: "type", params: { type: "number" }, message: "must be number" };
          if (vErrors === null) {
            vErrors = [err35];
          } else {
            vErrors.push(err35);
          }
          errors++;
        }
      }
      if (data.rest_long_m !== void 0) {
        let data11 = data.rest_long_m;
        if (typeof data11 == "number" && isFinite(data11)) {
          if (data11 > 1e3 || isNaN(data11)) {
            const err36 = { instancePath: instancePath + "/rest_long_m", schemaPath: "#/properties/rest_long_m/maximum", keyword: "maximum", params: { comparison: "<=", limit: 1e3 }, message: "must be <= 1000" };
            if (vErrors === null) {
              vErrors = [err36];
            } else {
              vErrors.push(err36);
            }
            errors++;
          }
          if (data11 < -1e3 || isNaN(data11)) {
            const err37 = { instancePath: instancePath + "/rest_long_m", schemaPath: "#/properties/rest_long_m/minimum", keyword: "minimum", params: { comparison: ">=", limit: -1e3 }, message: "must be >= -1000" };
            if (vErrors === null) {
              vErrors = [err37];
            } else {
              vErrors.push(err37);
            }
            errors++;
          }
        } else {
          const err38 = { instancePath: instancePath + "/rest_long_m", schemaPath: "#/properties/rest_long_m/type", keyword: "type", params: { type: "number" }, message: "must be number" };
          if (vErrors === null) {
            vErrors = [err38];
          } else {
            vErrors.push(err38);
          }
          errors++;
        }
      }
      if (data.target_m !== void 0) {
        let data12 = data.target_m;
        if (typeof data12 == "number" && isFinite(data12)) {
          if (data12 > 1e3 || isNaN(data12)) {
            const err39 = { instancePath: instancePath + "/target_m", schemaPath: "#/$defs/distance/maximum", keyword: "maximum", params: { comparison: "<=", limit: 1e3 }, message: "must be <= 1000" };
            if (vErrors === null) {
              vErrors = [err39];
            } else {
              vErrors.push(err39);
            }
            errors++;
          }
          if (data12 < 0 || isNaN(data12)) {
            const err40 = { instancePath: instancePath + "/target_m", schemaPath: "#/$defs/distance/minimum", keyword: "minimum", params: { comparison: ">=", limit: 0 }, message: "must be >= 0" };
            if (vErrors === null) {
              vErrors = [err40];
            } else {
              vErrors.push(err40);
            }
            errors++;
          }
        } else {
          const err41 = { instancePath: instancePath + "/target_m", schemaPath: "#/$defs/distance/type", keyword: "type", params: { type: "number" }, message: "must be number" };
          if (vErrors === null) {
            vErrors = [err41];
          } else {
            vErrors.push(err41);
          }
          errors++;
        }
      }
      if (data.carry_m !== void 0) {
        let data13 = data.carry_m;
        if (typeof data13 == "number" && isFinite(data13)) {
          if (data13 > 1e3 || isNaN(data13)) {
            const err42 = { instancePath: instancePath + "/carry_m", schemaPath: "#/$defs/distance/maximum", keyword: "maximum", params: { comparison: "<=", limit: 1e3 }, message: "must be <= 1000" };
            if (vErrors === null) {
              vErrors = [err42];
            } else {
              vErrors.push(err42);
            }
            errors++;
          }
          if (data13 < 0 || isNaN(data13)) {
            const err43 = { instancePath: instancePath + "/carry_m", schemaPath: "#/$defs/distance/minimum", keyword: "minimum", params: { comparison: ">=", limit: 0 }, message: "must be >= 0" };
            if (vErrors === null) {
              vErrors = [err43];
            } else {
              vErrors.push(err43);
            }
            errors++;
          }
        } else {
          const err44 = { instancePath: instancePath + "/carry_m", schemaPath: "#/$defs/distance/type", keyword: "type", params: { type: "number" }, message: "must be number" };
          if (vErrors === null) {
            vErrors = [err44];
          } else {
            vErrors.push(err44);
          }
          errors++;
        }
      }
      if (data.total_m !== void 0) {
        let data14 = data.total_m;
        if (typeof data14 == "number" && isFinite(data14)) {
          if (data14 > 1e3 || isNaN(data14)) {
            const err45 = { instancePath: instancePath + "/total_m", schemaPath: "#/$defs/distance/maximum", keyword: "maximum", params: { comparison: "<=", limit: 1e3 }, message: "must be <= 1000" };
            if (vErrors === null) {
              vErrors = [err45];
            } else {
              vErrors.push(err45);
            }
            errors++;
          }
          if (data14 < 0 || isNaN(data14)) {
            const err46 = { instancePath: instancePath + "/total_m", schemaPath: "#/$defs/distance/minimum", keyword: "minimum", params: { comparison: ">=", limit: 0 }, message: "must be >= 0" };
            if (vErrors === null) {
              vErrors = [err46];
            } else {
              vErrors.push(err46);
            }
            errors++;
          }
        } else {
          const err47 = { instancePath: instancePath + "/total_m", schemaPath: "#/$defs/distance/type", keyword: "type", params: { type: "number" }, message: "must be number" };
          if (vErrors === null) {
            vErrors = [err47];
          } else {
            vErrors.push(err47);
          }
          errors++;
        }
      }
      if (data.ball !== void 0) {
        if (!validate23(data.ball, { instancePath: instancePath + "/ball", parentData: data, parentDataProperty: "ball", rootData, dynamicAnchors })) {
          vErrors = vErrors === null ? validate23.errors : vErrors.concat(validate23.errors);
          errors = vErrors.length;
        }
      }
      if (data.club_delivery !== void 0) {
        if (!validate25(data.club_delivery, { instancePath: instancePath + "/club_delivery", parentData: data, parentDataProperty: "club_delivery", rootData, dynamicAnchors })) {
          vErrors = vErrors === null ? validate25.errors : vErrors.concat(validate25.errors);
          errors = vErrors.length;
        }
      }
      if (data.flight !== void 0) {
        if (!validate27(data.flight, { instancePath: instancePath + "/flight", parentData: data, parentDataProperty: "flight", rootData, dynamicAnchors })) {
          vErrors = vErrors === null ? validate27.errors : vErrors.concat(validate27.errors);
          errors = vErrors.length;
        }
      }
      if (data.extra !== void 0) {
        let data18 = data.extra;
        if (!(data18 && typeof data18 == "object" && !Array.isArray(data18))) {
          const err48 = { instancePath: instancePath + "/extra", schemaPath: "#/$defs/extra/type", keyword: "type", params: { type: "object" }, message: "must be object" };
          if (vErrors === null) {
            vErrors = [err48];
          } else {
            vErrors.push(err48);
          }
          errors++;
        }
      }
    } else {
      const err49 = { instancePath, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" };
      if (vErrors === null) {
        vErrors = [err49];
      } else {
        vErrors.push(err49);
      }
      errors++;
    }
    validate32.errors = vErrors;
    return errors === 0;
  }
  validate32.evaluated = { "props": true, "dynamicProps": false, "dynamicItems": false };
  function validate31(data, { instancePath = "", parentData, parentDataProperty, rootData = data, dynamicAnchors = {} } = {}) {
    let vErrors = null;
    let errors = 0;
    const evaluated0 = validate31.evaluated;
    if (evaluated0.dynamicProps) {
      evaluated0.props = void 0;
    }
    if (evaluated0.dynamicItems) {
      evaluated0.items = void 0;
    }
    if (data && typeof data == "object" && !Array.isArray(data)) {
      if (data.external_id === void 0) {
        const err0 = { instancePath, schemaPath: "#/required", keyword: "required", params: { missingProperty: "external_id" }, message: "must have required property 'external_id'" };
        if (vErrors === null) {
          vErrors = [err0];
        } else {
          vErrors.push(err0);
        }
        errors++;
      }
      for (const key0 in data) {
        if (!func1.call(schema73.properties, key0)) {
          const err1 = { instancePath, schemaPath: "#/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: key0 }, message: "must NOT have additional properties" };
          if (vErrors === null) {
            vErrors = [err1];
          } else {
            vErrors.push(err1);
          }
          errors++;
        }
      }
      if (data.external_id !== void 0) {
        let data0 = data.external_id;
        if (typeof data0 === "string") {
          if (func2(data0) > 400) {
            const err2 = { instancePath: instancePath + "/external_id", schemaPath: "#/$defs/id/maxLength", keyword: "maxLength", params: { limit: 400 }, message: "must NOT have more than 400 characters" };
            if (vErrors === null) {
              vErrors = [err2];
            } else {
              vErrors.push(err2);
            }
            errors++;
          }
          if (func2(data0) < 1) {
            const err3 = { instancePath: instancePath + "/external_id", schemaPath: "#/$defs/id/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" };
            if (vErrors === null) {
              vErrors = [err3];
            } else {
              vErrors.push(err3);
            }
            errors++;
          }
        } else {
          const err4 = { instancePath: instancePath + "/external_id", schemaPath: "#/$defs/id/type", keyword: "type", params: { type: "string" }, message: "must be string" };
          if (vErrors === null) {
            vErrors = [err4];
          } else {
            vErrors.push(err4);
          }
          errors++;
        }
      }
      if (data.kind !== void 0) {
        let data1 = data.kind;
        if (!(data1 === "simulator" || data1 === "course")) {
          const err5 = { instancePath: instancePath + "/kind", schemaPath: "#/properties/kind/enum", keyword: "enum", params: { allowedValues: schema73.properties.kind.enum }, message: "must be equal to one of the allowed values" };
          if (vErrors === null) {
            vErrors = [err5];
          } else {
            vErrors.push(err5);
          }
          errors++;
        }
      }
      if (data.played_at !== void 0) {
        let data2 = data.played_at;
        if (typeof data2 === "string") {
          if (!pattern6.test(data2)) {
            const err6 = { instancePath: instancePath + "/played_at", schemaPath: "#/$defs/time/pattern", keyword: "pattern", params: { pattern: "^[0-9]{4}-[0-9]{2}-[0-9]{2}T[0-9]{2}:[0-9]{2}:[0-9]{2}(\\.[0-9]{1,9})?(Z|[+-][0-9]{2}:[0-9]{2})$" }, message: 'must match pattern "^[0-9]{4}-[0-9]{2}-[0-9]{2}T[0-9]{2}:[0-9]{2}:[0-9]{2}(\\.[0-9]{1,9})?(Z|[+-][0-9]{2}:[0-9]{2})$"' };
            if (vErrors === null) {
              vErrors = [err6];
            } else {
              vErrors.push(err6);
            }
            errors++;
          }
          if (!formats0.validate(data2)) {
            const err7 = { instancePath: instancePath + "/played_at", schemaPath: "#/$defs/time/format", keyword: "format", params: { format: "date-time" }, message: 'must match format "date-time"' };
            if (vErrors === null) {
              vErrors = [err7];
            } else {
              vErrors.push(err7);
            }
            errors++;
          }
        } else {
          const err8 = { instancePath: instancePath + "/played_at", schemaPath: "#/$defs/time/type", keyword: "type", params: { type: "string" }, message: "must be string" };
          if (vErrors === null) {
            vErrors = [err8];
          } else {
            vErrors.push(err8);
          }
          errors++;
        }
      }
      if (data.course !== void 0) {
        let data3 = data.course;
        if (data3 && typeof data3 == "object" && !Array.isArray(data3)) {
          if (data3.name === void 0) {
            const err9 = { instancePath: instancePath + "/course", schemaPath: "#/properties/course/required", keyword: "required", params: { missingProperty: "name" }, message: "must have required property 'name'" };
            if (vErrors === null) {
              vErrors = [err9];
            } else {
              vErrors.push(err9);
            }
            errors++;
          }
          for (const key1 in data3) {
            if (!(key1 === "name")) {
              const err10 = { instancePath: instancePath + "/course", schemaPath: "#/properties/course/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: key1 }, message: "must NOT have additional properties" };
              if (vErrors === null) {
                vErrors = [err10];
              } else {
                vErrors.push(err10);
              }
              errors++;
            }
          }
          if (data3.name !== void 0) {
            let data4 = data3.name;
            if (typeof data4 === "string") {
              if (func2(data4) > 200) {
                const err11 = { instancePath: instancePath + "/course/name", schemaPath: "#/properties/course/properties/name/maxLength", keyword: "maxLength", params: { limit: 200 }, message: "must NOT have more than 200 characters" };
                if (vErrors === null) {
                  vErrors = [err11];
                } else {
                  vErrors.push(err11);
                }
                errors++;
              }
              if (func2(data4) < 1) {
                const err12 = { instancePath: instancePath + "/course/name", schemaPath: "#/properties/course/properties/name/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" };
                if (vErrors === null) {
                  vErrors = [err12];
                } else {
                  vErrors.push(err12);
                }
                errors++;
              }
            } else {
              const err13 = { instancePath: instancePath + "/course/name", schemaPath: "#/properties/course/properties/name/type", keyword: "type", params: { type: "string" }, message: "must be string" };
              if (vErrors === null) {
                vErrors = [err13];
              } else {
                vErrors.push(err13);
              }
              errors++;
            }
          }
        } else {
          const err14 = { instancePath: instancePath + "/course", schemaPath: "#/properties/course/type", keyword: "type", params: { type: "object" }, message: "must be object" };
          if (vErrors === null) {
            vErrors = [err14];
          } else {
            vErrors.push(err14);
          }
          errors++;
        }
      }
      if (data.tee !== void 0) {
        let data5 = data.tee;
        if (data5 && typeof data5 == "object" && !Array.isArray(data5)) {
          if (data5.name === void 0) {
            const err15 = { instancePath: instancePath + "/tee", schemaPath: "#/properties/tee/required", keyword: "required", params: { missingProperty: "name" }, message: "must have required property 'name'" };
            if (vErrors === null) {
              vErrors = [err15];
            } else {
              vErrors.push(err15);
            }
            errors++;
          }
          for (const key2 in data5) {
            if (!(key2 === "name")) {
              const err16 = { instancePath: instancePath + "/tee", schemaPath: "#/properties/tee/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: key2 }, message: "must NOT have additional properties" };
              if (vErrors === null) {
                vErrors = [err16];
              } else {
                vErrors.push(err16);
              }
              errors++;
            }
          }
          if (data5.name !== void 0) {
            let data6 = data5.name;
            if (typeof data6 === "string") {
              if (func2(data6) > 100) {
                const err17 = { instancePath: instancePath + "/tee/name", schemaPath: "#/properties/tee/properties/name/maxLength", keyword: "maxLength", params: { limit: 100 }, message: "must NOT have more than 100 characters" };
                if (vErrors === null) {
                  vErrors = [err17];
                } else {
                  vErrors.push(err17);
                }
                errors++;
              }
              if (func2(data6) < 1) {
                const err18 = { instancePath: instancePath + "/tee/name", schemaPath: "#/properties/tee/properties/name/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" };
                if (vErrors === null) {
                  vErrors = [err18];
                } else {
                  vErrors.push(err18);
                }
                errors++;
              }
            } else {
              const err19 = { instancePath: instancePath + "/tee/name", schemaPath: "#/properties/tee/properties/name/type", keyword: "type", params: { type: "string" }, message: "must be string" };
              if (vErrors === null) {
                vErrors = [err19];
              } else {
                vErrors.push(err19);
              }
              errors++;
            }
          }
        } else {
          const err20 = { instancePath: instancePath + "/tee", schemaPath: "#/properties/tee/type", keyword: "type", params: { type: "object" }, message: "must be object" };
          if (vErrors === null) {
            vErrors = [err20];
          } else {
            vErrors.push(err20);
          }
          errors++;
        }
      }
      if (data.holes_played !== void 0) {
        let data7 = data.holes_played;
        if (!(typeof data7 == "number" && (!(data7 % 1) && !isNaN(data7)) && isFinite(data7))) {
          const err21 = { instancePath: instancePath + "/holes_played", schemaPath: "#/properties/holes_played/type", keyword: "type", params: { type: "integer" }, message: "must be integer" };
          if (vErrors === null) {
            vErrors = [err21];
          } else {
            vErrors.push(err21);
          }
          errors++;
        }
      }
      if (data.par !== void 0) {
        let data8 = data.par;
        if (!(typeof data8 == "number" && (!(data8 % 1) && !isNaN(data8)) && isFinite(data8))) {
          const err22 = { instancePath: instancePath + "/par", schemaPath: "#/properties/par/type", keyword: "type", params: { type: "integer" }, message: "must be integer" };
          if (vErrors === null) {
            vErrors = [err22];
          } else {
            vErrors.push(err22);
          }
          errors++;
        }
      }
      if (data.gross_score !== void 0) {
        let data9 = data.gross_score;
        if (!(typeof data9 == "number" && (!(data9 % 1) && !isNaN(data9)) && isFinite(data9))) {
          const err23 = { instancePath: instancePath + "/gross_score", schemaPath: "#/properties/gross_score/type", keyword: "type", params: { type: "integer" }, message: "must be integer" };
          if (vErrors === null) {
            vErrors = [err23];
          } else {
            vErrors.push(err23);
          }
          errors++;
        }
      }
      if (data.to_par !== void 0) {
        let data10 = data.to_par;
        if (!(typeof data10 == "number" && (!(data10 % 1) && !isNaN(data10)) && isFinite(data10))) {
          const err24 = { instancePath: instancePath + "/to_par", schemaPath: "#/properties/to_par/type", keyword: "type", params: { type: "integer" }, message: "must be integer" };
          if (vErrors === null) {
            vErrors = [err24];
          } else {
            vErrors.push(err24);
          }
          errors++;
        }
      }
      if (data.stats !== void 0) {
        let data11 = data.stats;
        if (data11 && typeof data11 == "object" && !Array.isArray(data11)) {
          if (Object.keys(data11).length < 1) {
            const err25 = { instancePath: instancePath + "/stats", schemaPath: "#/properties/stats/minProperties", keyword: "minProperties", params: { limit: 1 }, message: "must NOT have fewer than 1 properties" };
            if (vErrors === null) {
              vErrors = [err25];
            } else {
              vErrors.push(err25);
            }
            errors++;
          }
          for (const key3 in data11) {
            if (!(key3 === "putts" || key3 === "greens_in_regulation" || key3 === "fairways_hit" || key3 === "fairways_left" || key3 === "fairways_right" || key3 === "drive_average_m" || key3 === "mulligans")) {
              const err26 = { instancePath: instancePath + "/stats", schemaPath: "#/properties/stats/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: key3 }, message: "must NOT have additional properties" };
              if (vErrors === null) {
                vErrors = [err26];
              } else {
                vErrors.push(err26);
              }
              errors++;
            }
          }
          if (data11.putts !== void 0) {
            let data12 = data11.putts;
            if (!(typeof data12 == "number" && (!(data12 % 1) && !isNaN(data12)) && isFinite(data12))) {
              const err27 = { instancePath: instancePath + "/stats/putts", schemaPath: "#/properties/stats/properties/putts/type", keyword: "type", params: { type: "integer" }, message: "must be integer" };
              if (vErrors === null) {
                vErrors = [err27];
              } else {
                vErrors.push(err27);
              }
              errors++;
            }
          }
          if (data11.greens_in_regulation !== void 0) {
            let data13 = data11.greens_in_regulation;
            if (!(typeof data13 == "number" && (!(data13 % 1) && !isNaN(data13)) && isFinite(data13))) {
              const err28 = { instancePath: instancePath + "/stats/greens_in_regulation", schemaPath: "#/properties/stats/properties/greens_in_regulation/type", keyword: "type", params: { type: "integer" }, message: "must be integer" };
              if (vErrors === null) {
                vErrors = [err28];
              } else {
                vErrors.push(err28);
              }
              errors++;
            }
          }
          if (data11.fairways_hit !== void 0) {
            let data14 = data11.fairways_hit;
            if (!(typeof data14 == "number" && (!(data14 % 1) && !isNaN(data14)) && isFinite(data14))) {
              const err29 = { instancePath: instancePath + "/stats/fairways_hit", schemaPath: "#/properties/stats/properties/fairways_hit/type", keyword: "type", params: { type: "integer" }, message: "must be integer" };
              if (vErrors === null) {
                vErrors = [err29];
              } else {
                vErrors.push(err29);
              }
              errors++;
            }
          }
          if (data11.fairways_left !== void 0) {
            let data15 = data11.fairways_left;
            if (!(typeof data15 == "number" && (!(data15 % 1) && !isNaN(data15)) && isFinite(data15))) {
              const err30 = { instancePath: instancePath + "/stats/fairways_left", schemaPath: "#/properties/stats/properties/fairways_left/type", keyword: "type", params: { type: "integer" }, message: "must be integer" };
              if (vErrors === null) {
                vErrors = [err30];
              } else {
                vErrors.push(err30);
              }
              errors++;
            }
          }
          if (data11.fairways_right !== void 0) {
            let data16 = data11.fairways_right;
            if (!(typeof data16 == "number" && (!(data16 % 1) && !isNaN(data16)) && isFinite(data16))) {
              const err31 = { instancePath: instancePath + "/stats/fairways_right", schemaPath: "#/properties/stats/properties/fairways_right/type", keyword: "type", params: { type: "integer" }, message: "must be integer" };
              if (vErrors === null) {
                vErrors = [err31];
              } else {
                vErrors.push(err31);
              }
              errors++;
            }
          }
          if (data11.drive_average_m !== void 0) {
            let data17 = data11.drive_average_m;
            if (!(typeof data17 == "number" && isFinite(data17))) {
              const err32 = { instancePath: instancePath + "/stats/drive_average_m", schemaPath: "#/$defs/number/type", keyword: "type", params: { type: "number" }, message: "must be number" };
              if (vErrors === null) {
                vErrors = [err32];
              } else {
                vErrors.push(err32);
              }
              errors++;
            }
          }
          if (data11.mulligans !== void 0) {
            let data18 = data11.mulligans;
            if (!(typeof data18 == "number" && (!(data18 % 1) && !isNaN(data18)) && isFinite(data18))) {
              const err33 = { instancePath: instancePath + "/stats/mulligans", schemaPath: "#/properties/stats/properties/mulligans/type", keyword: "type", params: { type: "integer" }, message: "must be integer" };
              if (vErrors === null) {
                vErrors = [err33];
              } else {
                vErrors.push(err33);
              }
              errors++;
            }
            if (typeof data18 == "number" && isFinite(data18)) {
              if (data18 < 0 || isNaN(data18)) {
                const err34 = { instancePath: instancePath + "/stats/mulligans", schemaPath: "#/properties/stats/properties/mulligans/minimum", keyword: "minimum", params: { comparison: ">=", limit: 0 }, message: "must be >= 0" };
                if (vErrors === null) {
                  vErrors = [err34];
                } else {
                  vErrors.push(err34);
                }
                errors++;
              }
            }
          }
        } else {
          const err35 = { instancePath: instancePath + "/stats", schemaPath: "#/properties/stats/type", keyword: "type", params: { type: "object" }, message: "must be object" };
          if (vErrors === null) {
            vErrors = [err35];
          } else {
            vErrors.push(err35);
          }
          errors++;
        }
      }
      if (data.holes !== void 0) {
        let data19 = data.holes;
        if (Array.isArray(data19)) {
          const len0 = data19.length;
          for (let i0 = 0; i0 < len0; i0++) {
            let data20 = data19[i0];
            if (data20 && typeof data20 == "object" && !Array.isArray(data20)) {
              if (data20.number === void 0) {
                const err36 = { instancePath: instancePath + "/holes/" + i0, schemaPath: "#/properties/holes/items/required", keyword: "required", params: { missingProperty: "number" }, message: "must have required property 'number'" };
                if (vErrors === null) {
                  vErrors = [err36];
                } else {
                  vErrors.push(err36);
                }
                errors++;
              }
              for (const key4 in data20) {
                if (!(key4 === "number" || key4 === "par" || key4 === "score" || key4 === "putts" || key4 === "gir" || key4 === "mulligans")) {
                  const err37 = { instancePath: instancePath + "/holes/" + i0, schemaPath: "#/properties/holes/items/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: key4 }, message: "must NOT have additional properties" };
                  if (vErrors === null) {
                    vErrors = [err37];
                  } else {
                    vErrors.push(err37);
                  }
                  errors++;
                }
              }
              if (data20.number !== void 0) {
                let data21 = data20.number;
                if (!(typeof data21 == "number" && (!(data21 % 1) && !isNaN(data21)) && isFinite(data21))) {
                  const err38 = { instancePath: instancePath + "/holes/" + i0 + "/number", schemaPath: "#/properties/holes/items/properties/number/type", keyword: "type", params: { type: "integer" }, message: "must be integer" };
                  if (vErrors === null) {
                    vErrors = [err38];
                  } else {
                    vErrors.push(err38);
                  }
                  errors++;
                }
                if (typeof data21 == "number" && isFinite(data21)) {
                  if (data21 > 36 || isNaN(data21)) {
                    const err39 = { instancePath: instancePath + "/holes/" + i0 + "/number", schemaPath: "#/properties/holes/items/properties/number/maximum", keyword: "maximum", params: { comparison: "<=", limit: 36 }, message: "must be <= 36" };
                    if (vErrors === null) {
                      vErrors = [err39];
                    } else {
                      vErrors.push(err39);
                    }
                    errors++;
                  }
                  if (data21 < 1 || isNaN(data21)) {
                    const err40 = { instancePath: instancePath + "/holes/" + i0 + "/number", schemaPath: "#/properties/holes/items/properties/number/minimum", keyword: "minimum", params: { comparison: ">=", limit: 1 }, message: "must be >= 1" };
                    if (vErrors === null) {
                      vErrors = [err40];
                    } else {
                      vErrors.push(err40);
                    }
                    errors++;
                  }
                }
              }
              if (data20.par !== void 0) {
                let data22 = data20.par;
                if (!(typeof data22 == "number" && (!(data22 % 1) && !isNaN(data22)) && isFinite(data22))) {
                  const err41 = { instancePath: instancePath + "/holes/" + i0 + "/par", schemaPath: "#/properties/holes/items/properties/par/type", keyword: "type", params: { type: "integer" }, message: "must be integer" };
                  if (vErrors === null) {
                    vErrors = [err41];
                  } else {
                    vErrors.push(err41);
                  }
                  errors++;
                }
              }
              if (data20.score !== void 0) {
                let data23 = data20.score;
                if (!(typeof data23 == "number" && (!(data23 % 1) && !isNaN(data23)) && isFinite(data23))) {
                  const err42 = { instancePath: instancePath + "/holes/" + i0 + "/score", schemaPath: "#/properties/holes/items/properties/score/type", keyword: "type", params: { type: "integer" }, message: "must be integer" };
                  if (vErrors === null) {
                    vErrors = [err42];
                  } else {
                    vErrors.push(err42);
                  }
                  errors++;
                }
              }
              if (data20.putts !== void 0) {
                let data24 = data20.putts;
                if (!(typeof data24 == "number" && (!(data24 % 1) && !isNaN(data24)) && isFinite(data24))) {
                  const err43 = { instancePath: instancePath + "/holes/" + i0 + "/putts", schemaPath: "#/properties/holes/items/properties/putts/type", keyword: "type", params: { type: "integer" }, message: "must be integer" };
                  if (vErrors === null) {
                    vErrors = [err43];
                  } else {
                    vErrors.push(err43);
                  }
                  errors++;
                }
              }
              if (data20.gir !== void 0) {
                if (typeof data20.gir !== "boolean") {
                  const err44 = { instancePath: instancePath + "/holes/" + i0 + "/gir", schemaPath: "#/properties/holes/items/properties/gir/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" };
                  if (vErrors === null) {
                    vErrors = [err44];
                  } else {
                    vErrors.push(err44);
                  }
                  errors++;
                }
              }
              if (data20.mulligans !== void 0) {
                let data26 = data20.mulligans;
                if (!(typeof data26 == "number" && (!(data26 % 1) && !isNaN(data26)) && isFinite(data26))) {
                  const err45 = { instancePath: instancePath + "/holes/" + i0 + "/mulligans", schemaPath: "#/properties/holes/items/properties/mulligans/type", keyword: "type", params: { type: "integer" }, message: "must be integer" };
                  if (vErrors === null) {
                    vErrors = [err45];
                  } else {
                    vErrors.push(err45);
                  }
                  errors++;
                }
                if (typeof data26 == "number" && isFinite(data26)) {
                  if (data26 < 0 || isNaN(data26)) {
                    const err46 = { instancePath: instancePath + "/holes/" + i0 + "/mulligans", schemaPath: "#/properties/holes/items/properties/mulligans/minimum", keyword: "minimum", params: { comparison: ">=", limit: 0 }, message: "must be >= 0" };
                    if (vErrors === null) {
                      vErrors = [err46];
                    } else {
                      vErrors.push(err46);
                    }
                    errors++;
                  }
                }
              }
            } else {
              const err47 = { instancePath: instancePath + "/holes/" + i0, schemaPath: "#/properties/holes/items/type", keyword: "type", params: { type: "object" }, message: "must be object" };
              if (vErrors === null) {
                vErrors = [err47];
              } else {
                vErrors.push(err47);
              }
              errors++;
            }
          }
        } else {
          const err48 = { instancePath: instancePath + "/holes", schemaPath: "#/properties/holes/type", keyword: "type", params: { type: "array" }, message: "must be array" };
          if (vErrors === null) {
            vErrors = [err48];
          } else {
            vErrors.push(err48);
          }
          errors++;
        }
      }
      if (data.shots !== void 0) {
        let data27 = data.shots;
        if (Array.isArray(data27)) {
          const len1 = data27.length;
          for (let i1 = 0; i1 < len1; i1++) {
            if (!validate32(data27[i1], { instancePath: instancePath + "/shots/" + i1, parentData: data27, parentDataProperty: i1, rootData, dynamicAnchors })) {
              vErrors = vErrors === null ? validate32.errors : vErrors.concat(validate32.errors);
              errors = vErrors.length;
            }
          }
        } else {
          const err49 = { instancePath: instancePath + "/shots", schemaPath: "#/properties/shots/type", keyword: "type", params: { type: "array" }, message: "must be array" };
          if (vErrors === null) {
            vErrors = [err49];
          } else {
            vErrors.push(err49);
          }
          errors++;
        }
      }
      if (data.shots_measured !== void 0) {
        if (true !== data.shots_measured) {
          const err50 = { instancePath: instancePath + "/shots_measured", schemaPath: "#/properties/shots_measured/const", keyword: "const", params: { allowedValue: true }, message: "must be equal to constant" };
          if (vErrors === null) {
            vErrors = [err50];
          } else {
            vErrors.push(err50);
          }
          errors++;
        }
      }
      if (data.extra !== void 0) {
        let data30 = data.extra;
        if (!(data30 && typeof data30 == "object" && !Array.isArray(data30))) {
          const err51 = { instancePath: instancePath + "/extra", schemaPath: "#/$defs/extra/type", keyword: "type", params: { type: "object" }, message: "must be object" };
          if (vErrors === null) {
            vErrors = [err51];
          } else {
            vErrors.push(err51);
          }
          errors++;
        }
      }
    } else {
      const err52 = { instancePath, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" };
      if (vErrors === null) {
        vErrors = [err52];
      } else {
        vErrors.push(err52);
      }
      errors++;
    }
    validate31.errors = vErrors;
    return errors === 0;
  }
  validate31.evaluated = { "props": true, "dynamicProps": false, "dynamicItems": false };
  var pattern17 = new RegExp("^[0-9a-f]{64}$", "u");
  function validate38(data, { instancePath = "", parentData, parentDataProperty, rootData = data, dynamicAnchors = {} } = {}) {
    let vErrors = null;
    let errors = 0;
    const evaluated0 = validate38.evaluated;
    if (evaluated0.dynamicProps) {
      evaluated0.props = void 0;
    }
    if (evaluated0.dynamicItems) {
      evaluated0.items = void 0;
    }
    if (data && typeof data == "object" && !Array.isArray(data)) {
      if (data.ref === void 0) {
        const err0 = { instancePath, schemaPath: "#/required", keyword: "required", params: { missingProperty: "ref" }, message: "must have required property 'ref'" };
        if (vErrors === null) {
          vErrors = [err0];
        } else {
          vErrors.push(err0);
        }
        errors++;
      }
      if (data.sessions === void 0) {
        const err1 = { instancePath, schemaPath: "#/required", keyword: "required", params: { missingProperty: "sessions" }, message: "must have required property 'sessions'" };
        if (vErrors === null) {
          vErrors = [err1];
        } else {
          vErrors.push(err1);
        }
        errors++;
      }
      for (const key0 in data) {
        if (!(key0 === "ref" || key0 === "name" || key0 === "email_ref" || key0 === "sessions" || key0 === "rounds")) {
          const err2 = { instancePath, schemaPath: "#/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: key0 }, message: "must NOT have additional properties" };
          if (vErrors === null) {
            vErrors = [err2];
          } else {
            vErrors.push(err2);
          }
          errors++;
        }
      }
      if (data.ref !== void 0) {
        let data0 = data.ref;
        if (typeof data0 === "string") {
          if (func2(data0) > 400) {
            const err3 = { instancePath: instancePath + "/ref", schemaPath: "#/$defs/id/maxLength", keyword: "maxLength", params: { limit: 400 }, message: "must NOT have more than 400 characters" };
            if (vErrors === null) {
              vErrors = [err3];
            } else {
              vErrors.push(err3);
            }
            errors++;
          }
          if (func2(data0) < 1) {
            const err4 = { instancePath: instancePath + "/ref", schemaPath: "#/$defs/id/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" };
            if (vErrors === null) {
              vErrors = [err4];
            } else {
              vErrors.push(err4);
            }
            errors++;
          }
        } else {
          const err5 = { instancePath: instancePath + "/ref", schemaPath: "#/$defs/id/type", keyword: "type", params: { type: "string" }, message: "must be string" };
          if (vErrors === null) {
            vErrors = [err5];
          } else {
            vErrors.push(err5);
          }
          errors++;
        }
      }
      if (data.name !== void 0) {
        let data1 = data.name;
        if (typeof data1 === "string") {
          if (func2(data1) > 200) {
            const err6 = { instancePath: instancePath + "/name", schemaPath: "#/properties/name/maxLength", keyword: "maxLength", params: { limit: 200 }, message: "must NOT have more than 200 characters" };
            if (vErrors === null) {
              vErrors = [err6];
            } else {
              vErrors.push(err6);
            }
            errors++;
          }
          if (func2(data1) < 1) {
            const err7 = { instancePath: instancePath + "/name", schemaPath: "#/properties/name/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" };
            if (vErrors === null) {
              vErrors = [err7];
            } else {
              vErrors.push(err7);
            }
            errors++;
          }
        } else {
          const err8 = { instancePath: instancePath + "/name", schemaPath: "#/properties/name/type", keyword: "type", params: { type: "string" }, message: "must be string" };
          if (vErrors === null) {
            vErrors = [err8];
          } else {
            vErrors.push(err8);
          }
          errors++;
        }
      }
      if (data.email_ref !== void 0) {
        let data2 = data.email_ref;
        if (typeof data2 === "string") {
          if (!pattern17.test(data2)) {
            const err9 = { instancePath: instancePath + "/email_ref", schemaPath: "#/properties/email_ref/pattern", keyword: "pattern", params: { pattern: "^[0-9a-f]{64}$" }, message: 'must match pattern "^[0-9a-f]{64}$"' };
            if (vErrors === null) {
              vErrors = [err9];
            } else {
              vErrors.push(err9);
            }
            errors++;
          }
        } else {
          const err10 = { instancePath: instancePath + "/email_ref", schemaPath: "#/properties/email_ref/type", keyword: "type", params: { type: "string" }, message: "must be string" };
          if (vErrors === null) {
            vErrors = [err10];
          } else {
            vErrors.push(err10);
          }
          errors++;
        }
      }
      if (data.sessions !== void 0) {
        let data3 = data.sessions;
        if (Array.isArray(data3)) {
          if (data3.length > 100) {
            const err11 = { instancePath: instancePath + "/sessions", schemaPath: "#/properties/sessions/maxItems", keyword: "maxItems", params: { limit: 100 }, message: "must NOT have more than 100 items" };
            if (vErrors === null) {
              vErrors = [err11];
            } else {
              vErrors.push(err11);
            }
            errors++;
          }
          const len0 = data3.length;
          for (let i0 = 0; i0 < len0; i0++) {
            if (!validate21(data3[i0], { instancePath: instancePath + "/sessions/" + i0, parentData: data3, parentDataProperty: i0, rootData, dynamicAnchors })) {
              vErrors = vErrors === null ? validate21.errors : vErrors.concat(validate21.errors);
              errors = vErrors.length;
            }
          }
        } else {
          const err12 = { instancePath: instancePath + "/sessions", schemaPath: "#/properties/sessions/type", keyword: "type", params: { type: "array" }, message: "must be array" };
          if (vErrors === null) {
            vErrors = [err12];
          } else {
            vErrors.push(err12);
          }
          errors++;
        }
      }
      if (data.rounds !== void 0) {
        let data5 = data.rounds;
        if (Array.isArray(data5)) {
          if (data5.length > 100) {
            const err13 = { instancePath: instancePath + "/rounds", schemaPath: "#/properties/rounds/maxItems", keyword: "maxItems", params: { limit: 100 }, message: "must NOT have more than 100 items" };
            if (vErrors === null) {
              vErrors = [err13];
            } else {
              vErrors.push(err13);
            }
            errors++;
          }
          const len1 = data5.length;
          for (let i1 = 0; i1 < len1; i1++) {
            if (!validate31(data5[i1], { instancePath: instancePath + "/rounds/" + i1, parentData: data5, parentDataProperty: i1, rootData, dynamicAnchors })) {
              vErrors = vErrors === null ? validate31.errors : vErrors.concat(validate31.errors);
              errors = vErrors.length;
            }
          }
        } else {
          const err14 = { instancePath: instancePath + "/rounds", schemaPath: "#/properties/rounds/type", keyword: "type", params: { type: "array" }, message: "must be array" };
          if (vErrors === null) {
            vErrors = [err14];
          } else {
            vErrors.push(err14);
          }
          errors++;
        }
      }
    } else {
      const err15 = { instancePath, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" };
      if (vErrors === null) {
        vErrors = [err15];
      } else {
        vErrors.push(err15);
      }
      errors++;
    }
    validate38.errors = vErrors;
    return errors === 0;
  }
  validate38.evaluated = { "props": true, "dynamicProps": false, "dynamicItems": false };
  var schema101 = { "type": "object", "additionalProperties": false, "required": ["code"], "properties": { "code": { "enum": ["auth_expired", "guard_limit", "provider_unavailable", "provider_blocked", "partial"] }, "message": { "type": "string", "maxLength": 500 }, "until": { "$ref": "#/$defs/time" } } };
  function validate42(data, { instancePath = "", parentData, parentDataProperty, rootData = data, dynamicAnchors = {} } = {}) {
    let vErrors = null;
    let errors = 0;
    const evaluated0 = validate42.evaluated;
    if (evaluated0.dynamicProps) {
      evaluated0.props = void 0;
    }
    if (evaluated0.dynamicItems) {
      evaluated0.items = void 0;
    }
    if (data && typeof data == "object" && !Array.isArray(data)) {
      if (data.code === void 0) {
        const err0 = { instancePath, schemaPath: "#/required", keyword: "required", params: { missingProperty: "code" }, message: "must have required property 'code'" };
        if (vErrors === null) {
          vErrors = [err0];
        } else {
          vErrors.push(err0);
        }
        errors++;
      }
      for (const key0 in data) {
        if (!(key0 === "code" || key0 === "message" || key0 === "until")) {
          const err1 = { instancePath, schemaPath: "#/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: key0 }, message: "must NOT have additional properties" };
          if (vErrors === null) {
            vErrors = [err1];
          } else {
            vErrors.push(err1);
          }
          errors++;
        }
      }
      if (data.code !== void 0) {
        let data0 = data.code;
        if (!(data0 === "auth_expired" || data0 === "guard_limit" || data0 === "provider_unavailable" || data0 === "provider_blocked" || data0 === "partial")) {
          const err2 = { instancePath: instancePath + "/code", schemaPath: "#/properties/code/enum", keyword: "enum", params: { allowedValues: schema101.properties.code.enum }, message: "must be equal to one of the allowed values" };
          if (vErrors === null) {
            vErrors = [err2];
          } else {
            vErrors.push(err2);
          }
          errors++;
        }
      }
      if (data.message !== void 0) {
        let data1 = data.message;
        if (typeof data1 === "string") {
          if (func2(data1) > 500) {
            const err3 = { instancePath: instancePath + "/message", schemaPath: "#/properties/message/maxLength", keyword: "maxLength", params: { limit: 500 }, message: "must NOT have more than 500 characters" };
            if (vErrors === null) {
              vErrors = [err3];
            } else {
              vErrors.push(err3);
            }
            errors++;
          }
        } else {
          const err4 = { instancePath: instancePath + "/message", schemaPath: "#/properties/message/type", keyword: "type", params: { type: "string" }, message: "must be string" };
          if (vErrors === null) {
            vErrors = [err4];
          } else {
            vErrors.push(err4);
          }
          errors++;
        }
      }
      if (data.until !== void 0) {
        let data2 = data.until;
        if (typeof data2 === "string") {
          if (!pattern6.test(data2)) {
            const err5 = { instancePath: instancePath + "/until", schemaPath: "#/$defs/time/pattern", keyword: "pattern", params: { pattern: "^[0-9]{4}-[0-9]{2}-[0-9]{2}T[0-9]{2}:[0-9]{2}:[0-9]{2}(\\.[0-9]{1,9})?(Z|[+-][0-9]{2}:[0-9]{2})$" }, message: 'must match pattern "^[0-9]{4}-[0-9]{2}-[0-9]{2}T[0-9]{2}:[0-9]{2}:[0-9]{2}(\\.[0-9]{1,9})?(Z|[+-][0-9]{2}:[0-9]{2})$"' };
            if (vErrors === null) {
              vErrors = [err5];
            } else {
              vErrors.push(err5);
            }
            errors++;
          }
          if (!formats0.validate(data2)) {
            const err6 = { instancePath: instancePath + "/until", schemaPath: "#/$defs/time/format", keyword: "format", params: { format: "date-time" }, message: 'must match format "date-time"' };
            if (vErrors === null) {
              vErrors = [err6];
            } else {
              vErrors.push(err6);
            }
            errors++;
          }
        } else {
          const err7 = { instancePath: instancePath + "/until", schemaPath: "#/$defs/time/type", keyword: "type", params: { type: "string" }, message: "must be string" };
          if (vErrors === null) {
            vErrors = [err7];
          } else {
            vErrors.push(err7);
          }
          errors++;
        }
      }
    } else {
      const err8 = { instancePath, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" };
      if (vErrors === null) {
        vErrors = [err8];
      } else {
        vErrors.push(err8);
      }
      errors++;
    }
    validate42.errors = vErrors;
    return errors === 0;
  }
  validate42.evaluated = { "props": true, "dynamicProps": false, "dynamicItems": false };
  function validate20(data, { instancePath = "", parentData, parentDataProperty, rootData = data, dynamicAnchors = {} } = {}) {
    ;
    let vErrors = null;
    let errors = 0;
    const evaluated0 = validate20.evaluated;
    if (evaluated0.dynamicProps) {
      evaluated0.props = void 0;
    }
    if (evaluated0.dynamicItems) {
      evaluated0.items = void 0;
    }
    if (data && typeof data == "object" && !Array.isArray(data)) {
      if (data.format === void 0) {
        const err0 = { instancePath, schemaPath: "#/required", keyword: "required", params: { missingProperty: "format" }, message: "must have required property 'format'" };
        if (vErrors === null) {
          vErrors = [err0];
        } else {
          vErrors.push(err0);
        }
        errors++;
      }
      if (data.provider === void 0) {
        const err1 = { instancePath, schemaPath: "#/required", keyword: "required", params: { missingProperty: "provider" }, message: "must have required property 'provider'" };
        if (vErrors === null) {
          vErrors = [err1];
        } else {
          vErrors.push(err1);
        }
        errors++;
      }
      if (data.account_ref === void 0) {
        const err2 = { instancePath, schemaPath: "#/required", keyword: "required", params: { missingProperty: "account_ref" }, message: "must have required property 'account_ref'" };
        if (vErrors === null) {
          vErrors = [err2];
        } else {
          vErrors.push(err2);
        }
        errors++;
      }
      if (data.generated_at === void 0) {
        const err3 = { instancePath, schemaPath: "#/required", keyword: "required", params: { missingProperty: "generated_at" }, message: "must have required property 'generated_at'" };
        if (vErrors === null) {
          vErrors = [err3];
        } else {
          vErrors.push(err3);
        }
        errors++;
      }
      if (data.sessions === void 0) {
        const err4 = { instancePath, schemaPath: "#/required", keyword: "required", params: { missingProperty: "sessions" }, message: "must have required property 'sessions'" };
        if (vErrors === null) {
          vErrors = [err4];
        } else {
          vErrors.push(err4);
        }
        errors++;
      }
      if (data.rounds === void 0) {
        const err5 = { instancePath, schemaPath: "#/required", keyword: "required", params: { missingProperty: "rounds" }, message: "must have required property 'rounds'" };
        if (vErrors === null) {
          vErrors = [err5];
        } else {
          vErrors.push(err5);
        }
        errors++;
      }
      for (const key0 in data) {
        if (!func1.call(schema31.properties, key0)) {
          const err6 = { instancePath, schemaPath: "#/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: key0 }, message: "must NOT have additional properties" };
          if (vErrors === null) {
            vErrors = [err6];
          } else {
            vErrors.push(err6);
          }
          errors++;
        }
      }
      if (data.format !== void 0) {
        if ("olmd/1" !== data.format) {
          const err7 = { instancePath: instancePath + "/format", schemaPath: "#/properties/format/const", keyword: "const", params: { allowedValue: "olmd/1" }, message: "must be equal to constant" };
          if (vErrors === null) {
            vErrors = [err7];
          } else {
            vErrors.push(err7);
          }
          errors++;
        }
      }
      if (data.provider !== void 0) {
        let data1 = data.provider;
        if (typeof data1 === "string") {
          if (!pattern4.test(data1)) {
            const err8 = { instancePath: instancePath + "/provider", schemaPath: "#/$defs/slug/pattern", keyword: "pattern", params: { pattern: "^[a-z][a-z0-9_-]{1,39}$" }, message: 'must match pattern "^[a-z][a-z0-9_-]{1,39}$"' };
            if (vErrors === null) {
              vErrors = [err8];
            } else {
              vErrors.push(err8);
            }
            errors++;
          }
        } else {
          const err9 = { instancePath: instancePath + "/provider", schemaPath: "#/$defs/slug/type", keyword: "type", params: { type: "string" }, message: "must be string" };
          if (vErrors === null) {
            vErrors = [err9];
          } else {
            vErrors.push(err9);
          }
          errors++;
        }
      }
      if (data.account_ref !== void 0) {
        let data2 = data.account_ref;
        if (typeof data2 === "string") {
          if (!pattern5.test(data2)) {
            const err10 = { instancePath: instancePath + "/account_ref", schemaPath: "#/properties/account_ref/pattern", keyword: "pattern", params: { pattern: "^[A-Za-z0-9_-]{16,128}$" }, message: 'must match pattern "^[A-Za-z0-9_-]{16,128}$"' };
            if (vErrors === null) {
              vErrors = [err10];
            } else {
              vErrors.push(err10);
            }
            errors++;
          }
        } else {
          const err11 = { instancePath: instancePath + "/account_ref", schemaPath: "#/properties/account_ref/type", keyword: "type", params: { type: "string" }, message: "must be string" };
          if (vErrors === null) {
            vErrors = [err11];
          } else {
            vErrors.push(err11);
          }
          errors++;
        }
      }
      if (data.generated_at !== void 0) {
        let data3 = data.generated_at;
        if (typeof data3 === "string") {
          if (!pattern6.test(data3)) {
            const err12 = { instancePath: instancePath + "/generated_at", schemaPath: "#/$defs/time/pattern", keyword: "pattern", params: { pattern: "^[0-9]{4}-[0-9]{2}-[0-9]{2}T[0-9]{2}:[0-9]{2}:[0-9]{2}(\\.[0-9]{1,9})?(Z|[+-][0-9]{2}:[0-9]{2})$" }, message: 'must match pattern "^[0-9]{4}-[0-9]{2}-[0-9]{2}T[0-9]{2}:[0-9]{2}:[0-9]{2}(\\.[0-9]{1,9})?(Z|[+-][0-9]{2}:[0-9]{2})$"' };
            if (vErrors === null) {
              vErrors = [err12];
            } else {
              vErrors.push(err12);
            }
            errors++;
          }
          if (!formats0.validate(data3)) {
            const err13 = { instancePath: instancePath + "/generated_at", schemaPath: "#/$defs/time/format", keyword: "format", params: { format: "date-time" }, message: 'must match format "date-time"' };
            if (vErrors === null) {
              vErrors = [err13];
            } else {
              vErrors.push(err13);
            }
            errors++;
          }
        } else {
          const err14 = { instancePath: instancePath + "/generated_at", schemaPath: "#/$defs/time/type", keyword: "type", params: { type: "string" }, message: "must be string" };
          if (vErrors === null) {
            vErrors = [err14];
          } else {
            vErrors.push(err14);
          }
          errors++;
        }
      }
      if (data.generator !== void 0) {
        let data4 = data.generator;
        if (data4 && typeof data4 == "object" && !Array.isArray(data4)) {
          if (data4.name === void 0) {
            const err15 = { instancePath: instancePath + "/generator", schemaPath: "#/properties/generator/required", keyword: "required", params: { missingProperty: "name" }, message: "must have required property 'name'" };
            if (vErrors === null) {
              vErrors = [err15];
            } else {
              vErrors.push(err15);
            }
            errors++;
          }
          for (const key1 in data4) {
            if (!(key1 === "name" || key1 === "version")) {
              const err16 = { instancePath: instancePath + "/generator", schemaPath: "#/properties/generator/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: key1 }, message: "must NOT have additional properties" };
              if (vErrors === null) {
                vErrors = [err16];
              } else {
                vErrors.push(err16);
              }
              errors++;
            }
          }
          if (data4.name !== void 0) {
            let data5 = data4.name;
            if (typeof data5 === "string") {
              if (func2(data5) > 100) {
                const err17 = { instancePath: instancePath + "/generator/name", schemaPath: "#/properties/generator/properties/name/maxLength", keyword: "maxLength", params: { limit: 100 }, message: "must NOT have more than 100 characters" };
                if (vErrors === null) {
                  vErrors = [err17];
                } else {
                  vErrors.push(err17);
                }
                errors++;
              }
              if (func2(data5) < 1) {
                const err18 = { instancePath: instancePath + "/generator/name", schemaPath: "#/properties/generator/properties/name/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" };
                if (vErrors === null) {
                  vErrors = [err18];
                } else {
                  vErrors.push(err18);
                }
                errors++;
              }
            } else {
              const err19 = { instancePath: instancePath + "/generator/name", schemaPath: "#/properties/generator/properties/name/type", keyword: "type", params: { type: "string" }, message: "must be string" };
              if (vErrors === null) {
                vErrors = [err19];
              } else {
                vErrors.push(err19);
              }
              errors++;
            }
          }
          if (data4.version !== void 0) {
            let data6 = data4.version;
            if (typeof data6 === "string") {
              if (func2(data6) > 50) {
                const err20 = { instancePath: instancePath + "/generator/version", schemaPath: "#/properties/generator/properties/version/maxLength", keyword: "maxLength", params: { limit: 50 }, message: "must NOT have more than 50 characters" };
                if (vErrors === null) {
                  vErrors = [err20];
                } else {
                  vErrors.push(err20);
                }
                errors++;
              }
              if (func2(data6) < 1) {
                const err21 = { instancePath: instancePath + "/generator/version", schemaPath: "#/properties/generator/properties/version/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" };
                if (vErrors === null) {
                  vErrors = [err21];
                } else {
                  vErrors.push(err21);
                }
                errors++;
              }
            } else {
              const err22 = { instancePath: instancePath + "/generator/version", schemaPath: "#/properties/generator/properties/version/type", keyword: "type", params: { type: "string" }, message: "must be string" };
              if (vErrors === null) {
                vErrors = [err22];
              } else {
                vErrors.push(err22);
              }
              errors++;
            }
          }
        } else {
          const err23 = { instancePath: instancePath + "/generator", schemaPath: "#/properties/generator/type", keyword: "type", params: { type: "object" }, message: "must be object" };
          if (vErrors === null) {
            vErrors = [err23];
          } else {
            vErrors.push(err23);
          }
          errors++;
        }
      }
      if (data.sync !== void 0) {
        let data7 = data.sync;
        if (data7 && typeof data7 == "object" && !Array.isArray(data7)) {
          for (const key2 in data7) {
            if (!(key2 === "plan_id" || key2 === "reason")) {
              const err24 = { instancePath: instancePath + "/sync", schemaPath: "#/properties/sync/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: key2 }, message: "must NOT have additional properties" };
              if (vErrors === null) {
                vErrors = [err24];
              } else {
                vErrors.push(err24);
              }
              errors++;
            }
          }
          if (data7.plan_id !== void 0) {
            let data8 = data7.plan_id;
            if (typeof data8 === "string") {
              if (func2(data8) > 200) {
                const err25 = { instancePath: instancePath + "/sync/plan_id", schemaPath: "#/properties/sync/properties/plan_id/maxLength", keyword: "maxLength", params: { limit: 200 }, message: "must NOT have more than 200 characters" };
                if (vErrors === null) {
                  vErrors = [err25];
                } else {
                  vErrors.push(err25);
                }
                errors++;
              }
              if (func2(data8) < 1) {
                const err26 = { instancePath: instancePath + "/sync/plan_id", schemaPath: "#/properties/sync/properties/plan_id/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" };
                if (vErrors === null) {
                  vErrors = [err26];
                } else {
                  vErrors.push(err26);
                }
                errors++;
              }
            } else {
              const err27 = { instancePath: instancePath + "/sync/plan_id", schemaPath: "#/properties/sync/properties/plan_id/type", keyword: "type", params: { type: "string" }, message: "must be string" };
              if (vErrors === null) {
                vErrors = [err27];
              } else {
                vErrors.push(err27);
              }
              errors++;
            }
          }
          if (data7.reason !== void 0) {
            let data9 = data7.reason;
            if (!(data9 === "connect" || data9 === "open" || data9 === "timer" || data9 === "manual" || data9 === "backfill")) {
              const err28 = { instancePath: instancePath + "/sync/reason", schemaPath: "#/properties/sync/properties/reason/enum", keyword: "enum", params: { allowedValues: schema31.properties.sync.properties.reason.enum }, message: "must be equal to one of the allowed values" };
              if (vErrors === null) {
                vErrors = [err28];
              } else {
                vErrors.push(err28);
              }
              errors++;
            }
          }
        } else {
          const err29 = { instancePath: instancePath + "/sync", schemaPath: "#/properties/sync/type", keyword: "type", params: { type: "object" }, message: "must be object" };
          if (vErrors === null) {
            vErrors = [err29];
          } else {
            vErrors.push(err29);
          }
          errors++;
        }
      }
      if (data.sessions !== void 0) {
        let data10 = data.sessions;
        if (Array.isArray(data10)) {
          const len0 = data10.length;
          for (let i0 = 0; i0 < len0; i0++) {
            if (!validate21(data10[i0], { instancePath: instancePath + "/sessions/" + i0, parentData: data10, parentDataProperty: i0, rootData, dynamicAnchors })) {
              vErrors = vErrors === null ? validate21.errors : vErrors.concat(validate21.errors);
              errors = vErrors.length;
            }
          }
        } else {
          const err30 = { instancePath: instancePath + "/sessions", schemaPath: "#/properties/sessions/type", keyword: "type", params: { type: "array" }, message: "must be array" };
          if (vErrors === null) {
            vErrors = [err30];
          } else {
            vErrors.push(err30);
          }
          errors++;
        }
      }
      if (data.rounds !== void 0) {
        let data12 = data.rounds;
        if (Array.isArray(data12)) {
          const len1 = data12.length;
          for (let i1 = 0; i1 < len1; i1++) {
            if (!validate31(data12[i1], { instancePath: instancePath + "/rounds/" + i1, parentData: data12, parentDataProperty: i1, rootData, dynamicAnchors })) {
              vErrors = vErrors === null ? validate31.errors : vErrors.concat(validate31.errors);
              errors = vErrors.length;
            }
          }
        } else {
          const err31 = { instancePath: instancePath + "/rounds", schemaPath: "#/properties/rounds/type", keyword: "type", params: { type: "array" }, message: "must be array" };
          if (vErrors === null) {
            vErrors = [err31];
          } else {
            vErrors.push(err31);
          }
          errors++;
        }
      }
      if (data.failed !== void 0) {
        let data14 = data.failed;
        if (Array.isArray(data14)) {
          const len2 = data14.length;
          for (let i2 = 0; i2 < len2; i2++) {
            let data15 = data14[i2];
            if (data15 && typeof data15 == "object" && !Array.isArray(data15)) {
              if (data15.external_id === void 0) {
                const err32 = { instancePath: instancePath + "/failed/" + i2, schemaPath: "#/properties/failed/items/required", keyword: "required", params: { missingProperty: "external_id" }, message: "must have required property 'external_id'" };
                if (vErrors === null) {
                  vErrors = [err32];
                } else {
                  vErrors.push(err32);
                }
                errors++;
              }
              for (const key3 in data15) {
                if (!(key3 === "external_id" || key3 === "started_at")) {
                  const err33 = { instancePath: instancePath + "/failed/" + i2, schemaPath: "#/properties/failed/items/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: key3 }, message: "must NOT have additional properties" };
                  if (vErrors === null) {
                    vErrors = [err33];
                  } else {
                    vErrors.push(err33);
                  }
                  errors++;
                }
              }
              if (data15.external_id !== void 0) {
                let data16 = data15.external_id;
                if (typeof data16 === "string") {
                  if (func2(data16) > 400) {
                    const err34 = { instancePath: instancePath + "/failed/" + i2 + "/external_id", schemaPath: "#/$defs/id/maxLength", keyword: "maxLength", params: { limit: 400 }, message: "must NOT have more than 400 characters" };
                    if (vErrors === null) {
                      vErrors = [err34];
                    } else {
                      vErrors.push(err34);
                    }
                    errors++;
                  }
                  if (func2(data16) < 1) {
                    const err35 = { instancePath: instancePath + "/failed/" + i2 + "/external_id", schemaPath: "#/$defs/id/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" };
                    if (vErrors === null) {
                      vErrors = [err35];
                    } else {
                      vErrors.push(err35);
                    }
                    errors++;
                  }
                } else {
                  const err36 = { instancePath: instancePath + "/failed/" + i2 + "/external_id", schemaPath: "#/$defs/id/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                  if (vErrors === null) {
                    vErrors = [err36];
                  } else {
                    vErrors.push(err36);
                  }
                  errors++;
                }
              }
              if (data15.started_at !== void 0) {
                let data17 = data15.started_at;
                if (typeof data17 === "string") {
                  if (!pattern6.test(data17)) {
                    const err37 = { instancePath: instancePath + "/failed/" + i2 + "/started_at", schemaPath: "#/$defs/time/pattern", keyword: "pattern", params: { pattern: "^[0-9]{4}-[0-9]{2}-[0-9]{2}T[0-9]{2}:[0-9]{2}:[0-9]{2}(\\.[0-9]{1,9})?(Z|[+-][0-9]{2}:[0-9]{2})$" }, message: 'must match pattern "^[0-9]{4}-[0-9]{2}-[0-9]{2}T[0-9]{2}:[0-9]{2}:[0-9]{2}(\\.[0-9]{1,9})?(Z|[+-][0-9]{2}:[0-9]{2})$"' };
                    if (vErrors === null) {
                      vErrors = [err37];
                    } else {
                      vErrors.push(err37);
                    }
                    errors++;
                  }
                  if (!formats0.validate(data17)) {
                    const err38 = { instancePath: instancePath + "/failed/" + i2 + "/started_at", schemaPath: "#/$defs/time/format", keyword: "format", params: { format: "date-time" }, message: 'must match format "date-time"' };
                    if (vErrors === null) {
                      vErrors = [err38];
                    } else {
                      vErrors.push(err38);
                    }
                    errors++;
                  }
                } else {
                  const err39 = { instancePath: instancePath + "/failed/" + i2 + "/started_at", schemaPath: "#/$defs/time/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                  if (vErrors === null) {
                    vErrors = [err39];
                  } else {
                    vErrors.push(err39);
                  }
                  errors++;
                }
              }
            } else {
              const err40 = { instancePath: instancePath + "/failed/" + i2, schemaPath: "#/properties/failed/items/type", keyword: "type", params: { type: "object" }, message: "must be object" };
              if (vErrors === null) {
                vErrors = [err40];
              } else {
                vErrors.push(err40);
              }
              errors++;
            }
          }
        } else {
          const err41 = { instancePath: instancePath + "/failed", schemaPath: "#/properties/failed/type", keyword: "type", params: { type: "array" }, message: "must be array" };
          if (vErrors === null) {
            vErrors = [err41];
          } else {
            vErrors.push(err41);
          }
          errors++;
        }
      }
      if (data.progress !== void 0) {
        let data18 = data.progress;
        if (data18 && typeof data18 == "object" && !Array.isArray(data18)) {
          if (Object.keys(data18).length < 1) {
            const err42 = { instancePath: instancePath + "/progress", schemaPath: "#/properties/progress/minProperties", keyword: "minProperties", params: { limit: 1 }, message: "must NOT have fewer than 1 properties" };
            if (vErrors === null) {
              vErrors = [err42];
            } else {
              vErrors.push(err42);
            }
            errors++;
          }
          for (const key4 in data18) {
            if (!func1.call(schema31.properties.progress.properties, key4)) {
              const err43 = { instancePath: instancePath + "/progress", schemaPath: "#/properties/progress/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: key4 }, message: "must NOT have additional properties" };
              if (vErrors === null) {
                vErrors = [err43];
              } else {
                vErrors.push(err43);
              }
              errors++;
            }
          }
          if (data18.more_available !== void 0) {
            if (typeof data18.more_available !== "boolean") {
              const err44 = { instancePath: instancePath + "/progress/more_available", schemaPath: "#/properties/progress/properties/more_available/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" };
              if (vErrors === null) {
                vErrors = [err44];
              } else {
                vErrors.push(err44);
              }
              errors++;
            }
          }
          if (data18.oldest_seen !== void 0) {
            let data20 = data18.oldest_seen;
            if (typeof data20 === "string") {
              if (!pattern6.test(data20)) {
                const err45 = { instancePath: instancePath + "/progress/oldest_seen", schemaPath: "#/$defs/time/pattern", keyword: "pattern", params: { pattern: "^[0-9]{4}-[0-9]{2}-[0-9]{2}T[0-9]{2}:[0-9]{2}:[0-9]{2}(\\.[0-9]{1,9})?(Z|[+-][0-9]{2}:[0-9]{2})$" }, message: 'must match pattern "^[0-9]{4}-[0-9]{2}-[0-9]{2}T[0-9]{2}:[0-9]{2}:[0-9]{2}(\\.[0-9]{1,9})?(Z|[+-][0-9]{2}:[0-9]{2})$"' };
                if (vErrors === null) {
                  vErrors = [err45];
                } else {
                  vErrors.push(err45);
                }
                errors++;
              }
              if (!formats0.validate(data20)) {
                const err46 = { instancePath: instancePath + "/progress/oldest_seen", schemaPath: "#/$defs/time/format", keyword: "format", params: { format: "date-time" }, message: 'must match format "date-time"' };
                if (vErrors === null) {
                  vErrors = [err46];
                } else {
                  vErrors.push(err46);
                }
                errors++;
              }
            } else {
              const err47 = { instancePath: instancePath + "/progress/oldest_seen", schemaPath: "#/$defs/time/type", keyword: "type", params: { type: "string" }, message: "must be string" };
              if (vErrors === null) {
                vErrors = [err47];
              } else {
                vErrors.push(err47);
              }
              errors++;
            }
          }
          if (data18.skipped_known !== void 0) {
            let data21 = data18.skipped_known;
            if (!(typeof data21 == "number" && (!(data21 % 1) && !isNaN(data21)) && isFinite(data21))) {
              const err48 = { instancePath: instancePath + "/progress/skipped_known", schemaPath: "#/properties/progress/properties/skipped_known/type", keyword: "type", params: { type: "integer" }, message: "must be integer" };
              if (vErrors === null) {
                vErrors = [err48];
              } else {
                vErrors.push(err48);
              }
              errors++;
            }
            if (typeof data21 == "number" && isFinite(data21)) {
              if (data21 < 0 || isNaN(data21)) {
                const err49 = { instancePath: instancePath + "/progress/skipped_known", schemaPath: "#/properties/progress/properties/skipped_known/minimum", keyword: "minimum", params: { comparison: ">=", limit: 0 }, message: "must be >= 0" };
                if (vErrors === null) {
                  vErrors = [err49];
                } else {
                  vErrors.push(err49);
                }
                errors++;
              }
            }
          }
          if (data18.sessions_left !== void 0) {
            let data22 = data18.sessions_left;
            if (!(typeof data22 == "number" && (!(data22 % 1) && !isNaN(data22)) && isFinite(data22))) {
              const err50 = { instancePath: instancePath + "/progress/sessions_left", schemaPath: "#/properties/progress/properties/sessions_left/type", keyword: "type", params: { type: "integer" }, message: "must be integer" };
              if (vErrors === null) {
                vErrors = [err50];
              } else {
                vErrors.push(err50);
              }
              errors++;
            }
            if (typeof data22 == "number" && isFinite(data22)) {
              if (data22 < 0 || isNaN(data22)) {
                const err51 = { instancePath: instancePath + "/progress/sessions_left", schemaPath: "#/properties/progress/properties/sessions_left/minimum", keyword: "minimum", params: { comparison: ">=", limit: 0 }, message: "must be >= 0" };
                if (vErrors === null) {
                  vErrors = [err51];
                } else {
                  vErrors.push(err51);
                }
                errors++;
              }
            }
          }
          if (data18.oldest_listed !== void 0) {
            let data23 = data18.oldest_listed;
            if (typeof data23 === "string") {
              if (!pattern6.test(data23)) {
                const err52 = { instancePath: instancePath + "/progress/oldest_listed", schemaPath: "#/$defs/time/pattern", keyword: "pattern", params: { pattern: "^[0-9]{4}-[0-9]{2}-[0-9]{2}T[0-9]{2}:[0-9]{2}:[0-9]{2}(\\.[0-9]{1,9})?(Z|[+-][0-9]{2}:[0-9]{2})$" }, message: 'must match pattern "^[0-9]{4}-[0-9]{2}-[0-9]{2}T[0-9]{2}:[0-9]{2}:[0-9]{2}(\\.[0-9]{1,9})?(Z|[+-][0-9]{2}:[0-9]{2})$"' };
                if (vErrors === null) {
                  vErrors = [err52];
                } else {
                  vErrors.push(err52);
                }
                errors++;
              }
              if (!formats0.validate(data23)) {
                const err53 = { instancePath: instancePath + "/progress/oldest_listed", schemaPath: "#/$defs/time/format", keyword: "format", params: { format: "date-time" }, message: 'must match format "date-time"' };
                if (vErrors === null) {
                  vErrors = [err53];
                } else {
                  vErrors.push(err53);
                }
                errors++;
              }
            } else {
              const err54 = { instancePath: instancePath + "/progress/oldest_listed", schemaPath: "#/$defs/time/type", keyword: "type", params: { type: "string" }, message: "must be string" };
              if (vErrors === null) {
                vErrors = [err54];
              } else {
                vErrors.push(err54);
              }
              errors++;
            }
          }
          if (data18.rounds_end !== void 0) {
            if (typeof data18.rounds_end !== "boolean") {
              const err55 = { instancePath: instancePath + "/progress/rounds_end", schemaPath: "#/properties/progress/properties/rounds_end/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" };
              if (vErrors === null) {
                vErrors = [err55];
              } else {
                vErrors.push(err55);
              }
              errors++;
            }
          }
          if (data18.sessions_asked !== void 0) {
            let data25 = data18.sessions_asked;
            if (Array.isArray(data25)) {
              if (data25.length > 1e3) {
                const err56 = { instancePath: instancePath + "/progress/sessions_asked", schemaPath: "#/properties/progress/properties/sessions_asked/maxItems", keyword: "maxItems", params: { limit: 1e3 }, message: "must NOT have more than 1000 items" };
                if (vErrors === null) {
                  vErrors = [err56];
                } else {
                  vErrors.push(err56);
                }
                errors++;
              }
              const len3 = data25.length;
              for (let i3 = 0; i3 < len3; i3++) {
                let data26 = data25[i3];
                if (typeof data26 === "string") {
                  if (func2(data26) > 200) {
                    const err57 = { instancePath: instancePath + "/progress/sessions_asked/" + i3, schemaPath: "#/properties/progress/properties/sessions_asked/items/maxLength", keyword: "maxLength", params: { limit: 200 }, message: "must NOT have more than 200 characters" };
                    if (vErrors === null) {
                      vErrors = [err57];
                    } else {
                      vErrors.push(err57);
                    }
                    errors++;
                  }
                  if (func2(data26) < 1) {
                    const err58 = { instancePath: instancePath + "/progress/sessions_asked/" + i3, schemaPath: "#/properties/progress/properties/sessions_asked/items/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" };
                    if (vErrors === null) {
                      vErrors = [err58];
                    } else {
                      vErrors.push(err58);
                    }
                    errors++;
                  }
                } else {
                  const err59 = { instancePath: instancePath + "/progress/sessions_asked/" + i3, schemaPath: "#/properties/progress/properties/sessions_asked/items/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                  if (vErrors === null) {
                    vErrors = [err59];
                  } else {
                    vErrors.push(err59);
                  }
                  errors++;
                }
              }
            } else {
              const err60 = { instancePath: instancePath + "/progress/sessions_asked", schemaPath: "#/properties/progress/properties/sessions_asked/type", keyword: "type", params: { type: "array" }, message: "must be array" };
              if (vErrors === null) {
                vErrors = [err60];
              } else {
                vErrors.push(err60);
              }
              errors++;
            }
          }
          if (data18.others !== void 0) {
            let data27 = data18.others;
            if (Array.isArray(data27)) {
              if (data27.length > 4e3) {
                const err61 = { instancePath: instancePath + "/progress/others", schemaPath: "#/properties/progress/properties/others/maxItems", keyword: "maxItems", params: { limit: 4e3 }, message: "must NOT have more than 4000 items" };
                if (vErrors === null) {
                  vErrors = [err61];
                } else {
                  vErrors.push(err61);
                }
                errors++;
              }
              const len4 = data27.length;
              for (let i4 = 0; i4 < len4; i4++) {
                let data28 = data27[i4];
                if (typeof data28 === "string") {
                  if (func2(data28) > 400) {
                    const err62 = { instancePath: instancePath + "/progress/others/" + i4, schemaPath: "#/properties/progress/properties/others/items/maxLength", keyword: "maxLength", params: { limit: 400 }, message: "must NOT have more than 400 characters" };
                    if (vErrors === null) {
                      vErrors = [err62];
                    } else {
                      vErrors.push(err62);
                    }
                    errors++;
                  }
                  if (func2(data28) < 1) {
                    const err63 = { instancePath: instancePath + "/progress/others/" + i4, schemaPath: "#/properties/progress/properties/others/items/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" };
                    if (vErrors === null) {
                      vErrors = [err63];
                    } else {
                      vErrors.push(err63);
                    }
                    errors++;
                  }
                } else {
                  const err64 = { instancePath: instancePath + "/progress/others/" + i4, schemaPath: "#/properties/progress/properties/others/items/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                  if (vErrors === null) {
                    vErrors = [err64];
                  } else {
                    vErrors.push(err64);
                  }
                  errors++;
                }
              }
            } else {
              const err65 = { instancePath: instancePath + "/progress/others", schemaPath: "#/properties/progress/properties/others/type", keyword: "type", params: { type: "array" }, message: "must be array" };
              if (vErrors === null) {
                vErrors = [err65];
              } else {
                vErrors.push(err65);
              }
              errors++;
            }
          }
          if (data18.others_checked !== void 0) {
            if (typeof data18.others_checked !== "boolean") {
              const err66 = { instancePath: instancePath + "/progress/others_checked", schemaPath: "#/properties/progress/properties/others_checked/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" };
              if (vErrors === null) {
                vErrors = [err66];
              } else {
                vErrors.push(err66);
              }
              errors++;
            }
          }
          if (data18.thin_listed !== void 0) {
            let data30 = data18.thin_listed;
            if (Array.isArray(data30)) {
              if (data30.length > 1e4) {
                const err67 = { instancePath: instancePath + "/progress/thin_listed", schemaPath: "#/properties/progress/properties/thin_listed/maxItems", keyword: "maxItems", params: { limit: 1e4 }, message: "must NOT have more than 10000 items" };
                if (vErrors === null) {
                  vErrors = [err67];
                } else {
                  vErrors.push(err67);
                }
                errors++;
              }
              const len5 = data30.length;
              for (let i5 = 0; i5 < len5; i5++) {
                let data31 = data30[i5];
                if (data31 && typeof data31 == "object" && !Array.isArray(data31)) {
                  if (data31.external_id === void 0) {
                    const err68 = { instancePath: instancePath + "/progress/thin_listed/" + i5, schemaPath: "#/properties/progress/properties/thin_listed/items/required", keyword: "required", params: { missingProperty: "external_id" }, message: "must have required property 'external_id'" };
                    if (vErrors === null) {
                      vErrors = [err68];
                    } else {
                      vErrors.push(err68);
                    }
                    errors++;
                  }
                  if (data31.started_at === void 0) {
                    const err69 = { instancePath: instancePath + "/progress/thin_listed/" + i5, schemaPath: "#/properties/progress/properties/thin_listed/items/required", keyword: "required", params: { missingProperty: "started_at" }, message: "must have required property 'started_at'" };
                    if (vErrors === null) {
                      vErrors = [err69];
                    } else {
                      vErrors.push(err69);
                    }
                    errors++;
                  }
                  for (const key5 in data31) {
                    if (!(key5 === "external_id" || key5 === "started_at")) {
                      const err70 = { instancePath: instancePath + "/progress/thin_listed/" + i5, schemaPath: "#/properties/progress/properties/thin_listed/items/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: key5 }, message: "must NOT have additional properties" };
                      if (vErrors === null) {
                        vErrors = [err70];
                      } else {
                        vErrors.push(err70);
                      }
                      errors++;
                    }
                  }
                  if (data31.external_id !== void 0) {
                    let data32 = data31.external_id;
                    if (typeof data32 === "string") {
                      if (func2(data32) > 400) {
                        const err71 = { instancePath: instancePath + "/progress/thin_listed/" + i5 + "/external_id", schemaPath: "#/$defs/id/maxLength", keyword: "maxLength", params: { limit: 400 }, message: "must NOT have more than 400 characters" };
                        if (vErrors === null) {
                          vErrors = [err71];
                        } else {
                          vErrors.push(err71);
                        }
                        errors++;
                      }
                      if (func2(data32) < 1) {
                        const err72 = { instancePath: instancePath + "/progress/thin_listed/" + i5 + "/external_id", schemaPath: "#/$defs/id/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" };
                        if (vErrors === null) {
                          vErrors = [err72];
                        } else {
                          vErrors.push(err72);
                        }
                        errors++;
                      }
                    } else {
                      const err73 = { instancePath: instancePath + "/progress/thin_listed/" + i5 + "/external_id", schemaPath: "#/$defs/id/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                      if (vErrors === null) {
                        vErrors = [err73];
                      } else {
                        vErrors.push(err73);
                      }
                      errors++;
                    }
                  }
                  if (data31.started_at !== void 0) {
                    let data33 = data31.started_at;
                    if (typeof data33 === "string") {
                      if (!pattern6.test(data33)) {
                        const err74 = { instancePath: instancePath + "/progress/thin_listed/" + i5 + "/started_at", schemaPath: "#/$defs/time/pattern", keyword: "pattern", params: { pattern: "^[0-9]{4}-[0-9]{2}-[0-9]{2}T[0-9]{2}:[0-9]{2}:[0-9]{2}(\\.[0-9]{1,9})?(Z|[+-][0-9]{2}:[0-9]{2})$" }, message: 'must match pattern "^[0-9]{4}-[0-9]{2}-[0-9]{2}T[0-9]{2}:[0-9]{2}:[0-9]{2}(\\.[0-9]{1,9})?(Z|[+-][0-9]{2}:[0-9]{2})$"' };
                        if (vErrors === null) {
                          vErrors = [err74];
                        } else {
                          vErrors.push(err74);
                        }
                        errors++;
                      }
                      if (!formats0.validate(data33)) {
                        const err75 = { instancePath: instancePath + "/progress/thin_listed/" + i5 + "/started_at", schemaPath: "#/$defs/time/format", keyword: "format", params: { format: "date-time" }, message: 'must match format "date-time"' };
                        if (vErrors === null) {
                          vErrors = [err75];
                        } else {
                          vErrors.push(err75);
                        }
                        errors++;
                      }
                    } else {
                      const err76 = { instancePath: instancePath + "/progress/thin_listed/" + i5 + "/started_at", schemaPath: "#/$defs/time/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                      if (vErrors === null) {
                        vErrors = [err76];
                      } else {
                        vErrors.push(err76);
                      }
                      errors++;
                    }
                  }
                } else {
                  const err77 = { instancePath: instancePath + "/progress/thin_listed/" + i5, schemaPath: "#/properties/progress/properties/thin_listed/items/type", keyword: "type", params: { type: "object" }, message: "must be object" };
                  if (vErrors === null) {
                    vErrors = [err77];
                  } else {
                    vErrors.push(err77);
                  }
                  errors++;
                }
              }
            } else {
              const err78 = { instancePath: instancePath + "/progress/thin_listed", schemaPath: "#/properties/progress/properties/thin_listed/type", keyword: "type", params: { type: "array" }, message: "must be array" };
              if (vErrors === null) {
                vErrors = [err78];
              } else {
                vErrors.push(err78);
              }
              errors++;
            }
          }
          if (data18.requests !== void 0) {
            let data34 = data18.requests;
            if (data34 && typeof data34 == "object" && !Array.isArray(data34)) {
              if (data34.total === void 0) {
                const err79 = { instancePath: instancePath + "/progress/requests", schemaPath: "#/properties/progress/properties/requests/required", keyword: "required", params: { missingProperty: "total" }, message: "must have required property 'total'" };
                if (vErrors === null) {
                  vErrors = [err79];
                } else {
                  vErrors.push(err79);
                }
                errors++;
              }
              for (const key6 in data34) {
                if (!(key6 === "total" || key6 === "kinds" || key6 === "statuses" || key6 === "held" || key6 === "stood" || key6 === "hour" || key6 === "day")) {
                  const err80 = { instancePath: instancePath + "/progress/requests", schemaPath: "#/properties/progress/properties/requests/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: key6 }, message: "must NOT have additional properties" };
                  if (vErrors === null) {
                    vErrors = [err80];
                  } else {
                    vErrors.push(err80);
                  }
                  errors++;
                }
              }
              if (data34.total !== void 0) {
                let data35 = data34.total;
                if (!(typeof data35 == "number" && (!(data35 % 1) && !isNaN(data35)) && isFinite(data35))) {
                  const err81 = { instancePath: instancePath + "/progress/requests/total", schemaPath: "#/properties/progress/properties/requests/properties/total/type", keyword: "type", params: { type: "integer" }, message: "must be integer" };
                  if (vErrors === null) {
                    vErrors = [err81];
                  } else {
                    vErrors.push(err81);
                  }
                  errors++;
                }
                if (typeof data35 == "number" && isFinite(data35)) {
                  if (data35 < 0 || isNaN(data35)) {
                    const err82 = { instancePath: instancePath + "/progress/requests/total", schemaPath: "#/properties/progress/properties/requests/properties/total/minimum", keyword: "minimum", params: { comparison: ">=", limit: 0 }, message: "must be >= 0" };
                    if (vErrors === null) {
                      vErrors = [err82];
                    } else {
                      vErrors.push(err82);
                    }
                    errors++;
                  }
                }
              }
              if (data34.kinds !== void 0) {
                let data36 = data34.kinds;
                if (data36 && typeof data36 == "object" && !Array.isArray(data36)) {
                  if (Object.keys(data36).length > 20) {
                    const err83 = { instancePath: instancePath + "/progress/requests/kinds", schemaPath: "#/properties/progress/properties/requests/properties/kinds/maxProperties", keyword: "maxProperties", params: { limit: 20 }, message: "must NOT have more than 20 properties" };
                    if (vErrors === null) {
                      vErrors = [err83];
                    } else {
                      vErrors.push(err83);
                    }
                    errors++;
                  }
                  if (Object.keys(data36).length < 1) {
                    const err84 = { instancePath: instancePath + "/progress/requests/kinds", schemaPath: "#/properties/progress/properties/requests/properties/kinds/minProperties", keyword: "minProperties", params: { limit: 1 }, message: "must NOT have fewer than 1 properties" };
                    if (vErrors === null) {
                      vErrors = [err84];
                    } else {
                      vErrors.push(err84);
                    }
                    errors++;
                  }
                  for (const key7 in data36) {
                    const _errs86 = errors;
                    if (typeof key7 === "string") {
                      if (!pattern15.test(key7)) {
                        const err85 = { instancePath: instancePath + "/progress/requests/kinds", schemaPath: "#/properties/progress/properties/requests/properties/kinds/propertyNames/pattern", keyword: "pattern", params: { pattern: "^[a-z][a-z0-9_]{0,31}$" }, message: 'must match pattern "^[a-z][a-z0-9_]{0,31}$"', propertyName: key7 };
                        if (vErrors === null) {
                          vErrors = [err85];
                        } else {
                          vErrors.push(err85);
                        }
                        errors++;
                      }
                    }
                    var valid27 = _errs86 === errors;
                    if (!valid27) {
                      const err86 = { instancePath: instancePath + "/progress/requests/kinds", schemaPath: "#/properties/progress/properties/requests/properties/kinds/propertyNames", keyword: "propertyNames", params: { propertyName: key7 }, message: "property name must be valid" };
                      if (vErrors === null) {
                        vErrors = [err86];
                      } else {
                        vErrors.push(err86);
                      }
                      errors++;
                    }
                  }
                  for (const key8 in data36) {
                    let data37 = data36[key8];
                    if (!(typeof data37 == "number" && (!(data37 % 1) && !isNaN(data37)) && isFinite(data37))) {
                      const err87 = { instancePath: instancePath + "/progress/requests/kinds/" + key8.replace(/~/g, "~0").replace(/\//g, "~1"), schemaPath: "#/properties/progress/properties/requests/properties/kinds/additionalProperties/type", keyword: "type", params: { type: "integer" }, message: "must be integer" };
                      if (vErrors === null) {
                        vErrors = [err87];
                      } else {
                        vErrors.push(err87);
                      }
                      errors++;
                    }
                    if (typeof data37 == "number" && isFinite(data37)) {
                      if (data37 < 1 || isNaN(data37)) {
                        const err88 = { instancePath: instancePath + "/progress/requests/kinds/" + key8.replace(/~/g, "~0").replace(/\//g, "~1"), schemaPath: "#/properties/progress/properties/requests/properties/kinds/additionalProperties/minimum", keyword: "minimum", params: { comparison: ">=", limit: 1 }, message: "must be >= 1" };
                        if (vErrors === null) {
                          vErrors = [err88];
                        } else {
                          vErrors.push(err88);
                        }
                        errors++;
                      }
                    }
                  }
                } else {
                  const err89 = { instancePath: instancePath + "/progress/requests/kinds", schemaPath: "#/properties/progress/properties/requests/properties/kinds/type", keyword: "type", params: { type: "object" }, message: "must be object" };
                  if (vErrors === null) {
                    vErrors = [err89];
                  } else {
                    vErrors.push(err89);
                  }
                  errors++;
                }
              }
              if (data34.statuses !== void 0) {
                let data38 = data34.statuses;
                if (data38 && typeof data38 == "object" && !Array.isArray(data38)) {
                  if (Object.keys(data38).length > 20) {
                    const err90 = { instancePath: instancePath + "/progress/requests/statuses", schemaPath: "#/properties/progress/properties/requests/properties/statuses/maxProperties", keyword: "maxProperties", params: { limit: 20 }, message: "must NOT have more than 20 properties" };
                    if (vErrors === null) {
                      vErrors = [err90];
                    } else {
                      vErrors.push(err90);
                    }
                    errors++;
                  }
                  if (Object.keys(data38).length < 1) {
                    const err91 = { instancePath: instancePath + "/progress/requests/statuses", schemaPath: "#/properties/progress/properties/requests/properties/statuses/minProperties", keyword: "minProperties", params: { limit: 1 }, message: "must NOT have fewer than 1 properties" };
                    if (vErrors === null) {
                      vErrors = [err91];
                    } else {
                      vErrors.push(err91);
                    }
                    errors++;
                  }
                  for (const key9 in data38) {
                    const _errs92 = errors;
                    if (typeof key9 === "string") {
                      if (!pattern16.test(key9)) {
                        const err92 = { instancePath: instancePath + "/progress/requests/statuses", schemaPath: "#/properties/progress/properties/requests/properties/statuses/propertyNames/pattern", keyword: "pattern", params: { pattern: "^([1-5][0-9]{2}|none)$" }, message: 'must match pattern "^([1-5][0-9]{2}|none)$"', propertyName: key9 };
                        if (vErrors === null) {
                          vErrors = [err92];
                        } else {
                          vErrors.push(err92);
                        }
                        errors++;
                      }
                    }
                    var valid29 = _errs92 === errors;
                    if (!valid29) {
                      const err93 = { instancePath: instancePath + "/progress/requests/statuses", schemaPath: "#/properties/progress/properties/requests/properties/statuses/propertyNames", keyword: "propertyNames", params: { propertyName: key9 }, message: "property name must be valid" };
                      if (vErrors === null) {
                        vErrors = [err93];
                      } else {
                        vErrors.push(err93);
                      }
                      errors++;
                    }
                  }
                  for (const key10 in data38) {
                    let data39 = data38[key10];
                    if (!(typeof data39 == "number" && (!(data39 % 1) && !isNaN(data39)) && isFinite(data39))) {
                      const err94 = { instancePath: instancePath + "/progress/requests/statuses/" + key10.replace(/~/g, "~0").replace(/\//g, "~1"), schemaPath: "#/properties/progress/properties/requests/properties/statuses/additionalProperties/type", keyword: "type", params: { type: "integer" }, message: "must be integer" };
                      if (vErrors === null) {
                        vErrors = [err94];
                      } else {
                        vErrors.push(err94);
                      }
                      errors++;
                    }
                    if (typeof data39 == "number" && isFinite(data39)) {
                      if (data39 < 1 || isNaN(data39)) {
                        const err95 = { instancePath: instancePath + "/progress/requests/statuses/" + key10.replace(/~/g, "~0").replace(/\//g, "~1"), schemaPath: "#/properties/progress/properties/requests/properties/statuses/additionalProperties/minimum", keyword: "minimum", params: { comparison: ">=", limit: 1 }, message: "must be >= 1" };
                        if (vErrors === null) {
                          vErrors = [err95];
                        } else {
                          vErrors.push(err95);
                        }
                        errors++;
                      }
                    }
                  }
                } else {
                  const err96 = { instancePath: instancePath + "/progress/requests/statuses", schemaPath: "#/properties/progress/properties/requests/properties/statuses/type", keyword: "type", params: { type: "object" }, message: "must be object" };
                  if (vErrors === null) {
                    vErrors = [err96];
                  } else {
                    vErrors.push(err96);
                  }
                  errors++;
                }
              }
              if (data34.held !== void 0) {
                let data40 = data34.held;
                if (Array.isArray(data40)) {
                  if (data40.length > 7) {
                    const err97 = { instancePath: instancePath + "/progress/requests/held", schemaPath: "#/properties/progress/properties/requests/properties/held/maxItems", keyword: "maxItems", params: { limit: 7 }, message: "must NOT have more than 7 items" };
                    if (vErrors === null) {
                      vErrors = [err97];
                    } else {
                      vErrors.push(err97);
                    }
                    errors++;
                  }
                  if (data40.length < 1) {
                    const err98 = { instancePath: instancePath + "/progress/requests/held", schemaPath: "#/properties/progress/properties/requests/properties/held/minItems", keyword: "minItems", params: { limit: 1 }, message: "must NOT have fewer than 1 items" };
                    if (vErrors === null) {
                      vErrors = [err98];
                    } else {
                      vErrors.push(err98);
                    }
                    errors++;
                  }
                  const len6 = data40.length;
                  for (let i6 = 0; i6 < len6; i6++) {
                    let data41 = data40[i6];
                    if (!(data41 === "backoff" || data41 === "busy" || data41 === "pause" || data41 === "per_day" || data41 === "per_hour" || data41 === "per_run" || data41 === "storage")) {
                      const err99 = { instancePath: instancePath + "/progress/requests/held/" + i6, schemaPath: "#/properties/progress/properties/requests/properties/held/items/enum", keyword: "enum", params: { allowedValues: schema31.properties.progress.properties.requests.properties.held.items.enum }, message: "must be equal to one of the allowed values" };
                      if (vErrors === null) {
                        vErrors = [err99];
                      } else {
                        vErrors.push(err99);
                      }
                      errors++;
                    }
                  }
                  let i7 = data40.length;
                  let j0;
                  if (i7 > 1) {
                    outer0: for (; i7--; ) {
                      for (j0 = i7; j0--; ) {
                        if (func0(data40[i7], data40[j0])) {
                          const err100 = { instancePath: instancePath + "/progress/requests/held", schemaPath: "#/properties/progress/properties/requests/properties/held/uniqueItems", keyword: "uniqueItems", params: { i: i7, j: j0 }, message: "must NOT have duplicate items (items ## " + j0 + " and " + i7 + " are identical)" };
                          if (vErrors === null) {
                            vErrors = [err100];
                          } else {
                            vErrors.push(err100);
                          }
                          errors++;
                          break outer0;
                        }
                      }
                    }
                  }
                } else {
                  const err101 = { instancePath: instancePath + "/progress/requests/held", schemaPath: "#/properties/progress/properties/requests/properties/held/type", keyword: "type", params: { type: "array" }, message: "must be array" };
                  if (vErrors === null) {
                    vErrors = [err101];
                  } else {
                    vErrors.push(err101);
                  }
                  errors++;
                }
              }
              if (data34.stood !== void 0) {
                if (true !== data34.stood) {
                  const err102 = { instancePath: instancePath + "/progress/requests/stood", schemaPath: "#/properties/progress/properties/requests/properties/stood/const", keyword: "const", params: { allowedValue: true }, message: "must be equal to constant" };
                  if (vErrors === null) {
                    vErrors = [err102];
                  } else {
                    vErrors.push(err102);
                  }
                  errors++;
                }
              }
              if (data34.hour !== void 0) {
                let data43 = data34.hour;
                if (!(typeof data43 == "number" && (!(data43 % 1) && !isNaN(data43)) && isFinite(data43))) {
                  const err103 = { instancePath: instancePath + "/progress/requests/hour", schemaPath: "#/properties/progress/properties/requests/properties/hour/type", keyword: "type", params: { type: "integer" }, message: "must be integer" };
                  if (vErrors === null) {
                    vErrors = [err103];
                  } else {
                    vErrors.push(err103);
                  }
                  errors++;
                }
                if (typeof data43 == "number" && isFinite(data43)) {
                  if (data43 < 0 || isNaN(data43)) {
                    const err104 = { instancePath: instancePath + "/progress/requests/hour", schemaPath: "#/properties/progress/properties/requests/properties/hour/minimum", keyword: "minimum", params: { comparison: ">=", limit: 0 }, message: "must be >= 0" };
                    if (vErrors === null) {
                      vErrors = [err104];
                    } else {
                      vErrors.push(err104);
                    }
                    errors++;
                  }
                }
              }
              if (data34.day !== void 0) {
                let data44 = data34.day;
                if (!(typeof data44 == "number" && (!(data44 % 1) && !isNaN(data44)) && isFinite(data44))) {
                  const err105 = { instancePath: instancePath + "/progress/requests/day", schemaPath: "#/properties/progress/properties/requests/properties/day/type", keyword: "type", params: { type: "integer" }, message: "must be integer" };
                  if (vErrors === null) {
                    vErrors = [err105];
                  } else {
                    vErrors.push(err105);
                  }
                  errors++;
                }
                if (typeof data44 == "number" && isFinite(data44)) {
                  if (data44 < 0 || isNaN(data44)) {
                    const err106 = { instancePath: instancePath + "/progress/requests/day", schemaPath: "#/properties/progress/properties/requests/properties/day/minimum", keyword: "minimum", params: { comparison: ">=", limit: 0 }, message: "must be >= 0" };
                    if (vErrors === null) {
                      vErrors = [err106];
                    } else {
                      vErrors.push(err106);
                    }
                    errors++;
                  }
                }
              }
            } else {
              const err107 = { instancePath: instancePath + "/progress/requests", schemaPath: "#/properties/progress/properties/requests/type", keyword: "type", params: { type: "object" }, message: "must be object" };
              if (vErrors === null) {
                vErrors = [err107];
              } else {
                vErrors.push(err107);
              }
              errors++;
            }
          }
        } else {
          const err108 = { instancePath: instancePath + "/progress", schemaPath: "#/properties/progress/type", keyword: "type", params: { type: "object" }, message: "must be object" };
          if (vErrors === null) {
            vErrors = [err108];
          } else {
            vErrors.push(err108);
          }
          errors++;
        }
      }
      if (data.pupils !== void 0) {
        let data45 = data.pupils;
        if (data45 && typeof data45 == "object" && !Array.isArray(data45)) {
          if (data45.people === void 0) {
            const err109 = { instancePath: instancePath + "/pupils", schemaPath: "#/properties/pupils/required", keyword: "required", params: { missingProperty: "people" }, message: "must have required property 'people'" };
            if (vErrors === null) {
              vErrors = [err109];
            } else {
              vErrors.push(err109);
            }
            errors++;
          }
          for (const key11 in data45) {
            if (!(key11 === "people" || key11 === "more" || key11 === "complete" || key11 === "coach" || key11 === "rounds" || key11 === "listed" || key11 === "oldest_seen" || key11 === "failed")) {
              const err110 = { instancePath: instancePath + "/pupils", schemaPath: "#/properties/pupils/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: key11 }, message: "must NOT have additional properties" };
              if (vErrors === null) {
                vErrors = [err110];
              } else {
                vErrors.push(err110);
              }
              errors++;
            }
          }
          if (data45.people !== void 0) {
            let data46 = data45.people;
            if (Array.isArray(data46)) {
              if (data46.length > 1e3) {
                const err111 = { instancePath: instancePath + "/pupils/people", schemaPath: "#/properties/pupils/properties/people/maxItems", keyword: "maxItems", params: { limit: 1e3 }, message: "must NOT have more than 1000 items" };
                if (vErrors === null) {
                  vErrors = [err111];
                } else {
                  vErrors.push(err111);
                }
                errors++;
              }
              const len7 = data46.length;
              for (let i8 = 0; i8 < len7; i8++) {
                if (!validate38(data46[i8], { instancePath: instancePath + "/pupils/people/" + i8, parentData: data46, parentDataProperty: i8, rootData, dynamicAnchors })) {
                  vErrors = vErrors === null ? validate38.errors : vErrors.concat(validate38.errors);
                  errors = vErrors.length;
                }
              }
            } else {
              const err112 = { instancePath: instancePath + "/pupils/people", schemaPath: "#/properties/pupils/properties/people/type", keyword: "type", params: { type: "array" }, message: "must be array" };
              if (vErrors === null) {
                vErrors = [err112];
              } else {
                vErrors.push(err112);
              }
              errors++;
            }
          }
          if (data45.more !== void 0) {
            if (typeof data45.more !== "boolean") {
              const err113 = { instancePath: instancePath + "/pupils/more", schemaPath: "#/properties/pupils/properties/more/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" };
              if (vErrors === null) {
                vErrors = [err113];
              } else {
                vErrors.push(err113);
              }
              errors++;
            }
          }
          if (data45.complete !== void 0) {
            if (typeof data45.complete !== "boolean") {
              const err114 = { instancePath: instancePath + "/pupils/complete", schemaPath: "#/properties/pupils/properties/complete/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" };
              if (vErrors === null) {
                vErrors = [err114];
              } else {
                vErrors.push(err114);
              }
              errors++;
            }
          }
          if (data45.coach !== void 0) {
            if (typeof data45.coach !== "boolean") {
              const err115 = { instancePath: instancePath + "/pupils/coach", schemaPath: "#/properties/pupils/properties/coach/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" };
              if (vErrors === null) {
                vErrors = [err115];
              } else {
                vErrors.push(err115);
              }
              errors++;
            }
          }
          if (data45.rounds !== void 0) {
            if (typeof data45.rounds !== "boolean") {
              const err116 = { instancePath: instancePath + "/pupils/rounds", schemaPath: "#/properties/pupils/properties/rounds/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" };
              if (vErrors === null) {
                vErrors = [err116];
              } else {
                vErrors.push(err116);
              }
              errors++;
            }
          }
          if (data45.listed !== void 0) {
            let data52 = data45.listed;
            if (Array.isArray(data52)) {
              if (data52.length > 2e3) {
                const err117 = { instancePath: instancePath + "/pupils/listed", schemaPath: "#/properties/pupils/properties/listed/maxItems", keyword: "maxItems", params: { limit: 2e3 }, message: "must NOT have more than 2000 items" };
                if (vErrors === null) {
                  vErrors = [err117];
                } else {
                  vErrors.push(err117);
                }
                errors++;
              }
              const len8 = data52.length;
              for (let i9 = 0; i9 < len8; i9++) {
                let data53 = data52[i9];
                if (data53 && typeof data53 == "object" && !Array.isArray(data53)) {
                  if (data53.external_id === void 0) {
                    const err118 = { instancePath: instancePath + "/pupils/listed/" + i9, schemaPath: "#/properties/pupils/properties/listed/items/required", keyword: "required", params: { missingProperty: "external_id" }, message: "must have required property 'external_id'" };
                    if (vErrors === null) {
                      vErrors = [err118];
                    } else {
                      vErrors.push(err118);
                    }
                    errors++;
                  }
                  if (data53.started_at === void 0) {
                    const err119 = { instancePath: instancePath + "/pupils/listed/" + i9, schemaPath: "#/properties/pupils/properties/listed/items/required", keyword: "required", params: { missingProperty: "started_at" }, message: "must have required property 'started_at'" };
                    if (vErrors === null) {
                      vErrors = [err119];
                    } else {
                      vErrors.push(err119);
                    }
                    errors++;
                  }
                  if (data53.ref === void 0) {
                    const err120 = { instancePath: instancePath + "/pupils/listed/" + i9, schemaPath: "#/properties/pupils/properties/listed/items/required", keyword: "required", params: { missingProperty: "ref" }, message: "must have required property 'ref'" };
                    if (vErrors === null) {
                      vErrors = [err120];
                    } else {
                      vErrors.push(err120);
                    }
                    errors++;
                  }
                  for (const key12 in data53) {
                    if (!(key12 === "external_id" || key12 === "started_at" || key12 === "ref" || key12 === "round" || key12 === "hint")) {
                      const err121 = { instancePath: instancePath + "/pupils/listed/" + i9, schemaPath: "#/properties/pupils/properties/listed/items/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: key12 }, message: "must NOT have additional properties" };
                      if (vErrors === null) {
                        vErrors = [err121];
                      } else {
                        vErrors.push(err121);
                      }
                      errors++;
                    }
                  }
                  if (data53.external_id !== void 0) {
                    let data54 = data53.external_id;
                    if (typeof data54 === "string") {
                      if (func2(data54) > 400) {
                        const err122 = { instancePath: instancePath + "/pupils/listed/" + i9 + "/external_id", schemaPath: "#/$defs/id/maxLength", keyword: "maxLength", params: { limit: 400 }, message: "must NOT have more than 400 characters" };
                        if (vErrors === null) {
                          vErrors = [err122];
                        } else {
                          vErrors.push(err122);
                        }
                        errors++;
                      }
                      if (func2(data54) < 1) {
                        const err123 = { instancePath: instancePath + "/pupils/listed/" + i9 + "/external_id", schemaPath: "#/$defs/id/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" };
                        if (vErrors === null) {
                          vErrors = [err123];
                        } else {
                          vErrors.push(err123);
                        }
                        errors++;
                      }
                    } else {
                      const err124 = { instancePath: instancePath + "/pupils/listed/" + i9 + "/external_id", schemaPath: "#/$defs/id/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                      if (vErrors === null) {
                        vErrors = [err124];
                      } else {
                        vErrors.push(err124);
                      }
                      errors++;
                    }
                  }
                  if (data53.started_at !== void 0) {
                    let data55 = data53.started_at;
                    if (typeof data55 === "string") {
                      if (!pattern6.test(data55)) {
                        const err125 = { instancePath: instancePath + "/pupils/listed/" + i9 + "/started_at", schemaPath: "#/$defs/time/pattern", keyword: "pattern", params: { pattern: "^[0-9]{4}-[0-9]{2}-[0-9]{2}T[0-9]{2}:[0-9]{2}:[0-9]{2}(\\.[0-9]{1,9})?(Z|[+-][0-9]{2}:[0-9]{2})$" }, message: 'must match pattern "^[0-9]{4}-[0-9]{2}-[0-9]{2}T[0-9]{2}:[0-9]{2}:[0-9]{2}(\\.[0-9]{1,9})?(Z|[+-][0-9]{2}:[0-9]{2})$"' };
                        if (vErrors === null) {
                          vErrors = [err125];
                        } else {
                          vErrors.push(err125);
                        }
                        errors++;
                      }
                      if (!formats0.validate(data55)) {
                        const err126 = { instancePath: instancePath + "/pupils/listed/" + i9 + "/started_at", schemaPath: "#/$defs/time/format", keyword: "format", params: { format: "date-time" }, message: 'must match format "date-time"' };
                        if (vErrors === null) {
                          vErrors = [err126];
                        } else {
                          vErrors.push(err126);
                        }
                        errors++;
                      }
                    } else {
                      const err127 = { instancePath: instancePath + "/pupils/listed/" + i9 + "/started_at", schemaPath: "#/$defs/time/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                      if (vErrors === null) {
                        vErrors = [err127];
                      } else {
                        vErrors.push(err127);
                      }
                      errors++;
                    }
                  }
                  if (data53.ref !== void 0) {
                    let data56 = data53.ref;
                    if (typeof data56 === "string") {
                      if (func2(data56) > 400) {
                        const err128 = { instancePath: instancePath + "/pupils/listed/" + i9 + "/ref", schemaPath: "#/$defs/id/maxLength", keyword: "maxLength", params: { limit: 400 }, message: "must NOT have more than 400 characters" };
                        if (vErrors === null) {
                          vErrors = [err128];
                        } else {
                          vErrors.push(err128);
                        }
                        errors++;
                      }
                      if (func2(data56) < 1) {
                        const err129 = { instancePath: instancePath + "/pupils/listed/" + i9 + "/ref", schemaPath: "#/$defs/id/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" };
                        if (vErrors === null) {
                          vErrors = [err129];
                        } else {
                          vErrors.push(err129);
                        }
                        errors++;
                      }
                    } else {
                      const err130 = { instancePath: instancePath + "/pupils/listed/" + i9 + "/ref", schemaPath: "#/$defs/id/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                      if (vErrors === null) {
                        vErrors = [err130];
                      } else {
                        vErrors.push(err130);
                      }
                      errors++;
                    }
                  }
                  if (data53.round !== void 0) {
                    if (true !== data53.round) {
                      const err131 = { instancePath: instancePath + "/pupils/listed/" + i9 + "/round", schemaPath: "#/properties/pupils/properties/listed/items/properties/round/const", keyword: "const", params: { allowedValue: true }, message: "must be equal to constant" };
                      if (vErrors === null) {
                        vErrors = [err131];
                      } else {
                        vErrors.push(err131);
                      }
                      errors++;
                    }
                  }
                  if (data53.hint !== void 0) {
                    let data58 = data53.hint;
                    if (typeof data58 === "string") {
                      if (func2(data58) > 300) {
                        const err132 = { instancePath: instancePath + "/pupils/listed/" + i9 + "/hint", schemaPath: "#/properties/pupils/properties/listed/items/properties/hint/maxLength", keyword: "maxLength", params: { limit: 300 }, message: "must NOT have more than 300 characters" };
                        if (vErrors === null) {
                          vErrors = [err132];
                        } else {
                          vErrors.push(err132);
                        }
                        errors++;
                      }
                      if (func2(data58) < 1) {
                        const err133 = { instancePath: instancePath + "/pupils/listed/" + i9 + "/hint", schemaPath: "#/properties/pupils/properties/listed/items/properties/hint/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" };
                        if (vErrors === null) {
                          vErrors = [err133];
                        } else {
                          vErrors.push(err133);
                        }
                        errors++;
                      }
                    } else {
                      const err134 = { instancePath: instancePath + "/pupils/listed/" + i9 + "/hint", schemaPath: "#/properties/pupils/properties/listed/items/properties/hint/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                      if (vErrors === null) {
                        vErrors = [err134];
                      } else {
                        vErrors.push(err134);
                      }
                      errors++;
                    }
                  }
                } else {
                  const err135 = { instancePath: instancePath + "/pupils/listed/" + i9, schemaPath: "#/properties/pupils/properties/listed/items/type", keyword: "type", params: { type: "object" }, message: "must be object" };
                  if (vErrors === null) {
                    vErrors = [err135];
                  } else {
                    vErrors.push(err135);
                  }
                  errors++;
                }
              }
            } else {
              const err136 = { instancePath: instancePath + "/pupils/listed", schemaPath: "#/properties/pupils/properties/listed/type", keyword: "type", params: { type: "array" }, message: "must be array" };
              if (vErrors === null) {
                vErrors = [err136];
              } else {
                vErrors.push(err136);
              }
              errors++;
            }
          }
          if (data45.oldest_seen !== void 0) {
            let data59 = data45.oldest_seen;
            if (typeof data59 === "string") {
              if (!pattern6.test(data59)) {
                const err137 = { instancePath: instancePath + "/pupils/oldest_seen", schemaPath: "#/$defs/time/pattern", keyword: "pattern", params: { pattern: "^[0-9]{4}-[0-9]{2}-[0-9]{2}T[0-9]{2}:[0-9]{2}:[0-9]{2}(\\.[0-9]{1,9})?(Z|[+-][0-9]{2}:[0-9]{2})$" }, message: 'must match pattern "^[0-9]{4}-[0-9]{2}-[0-9]{2}T[0-9]{2}:[0-9]{2}:[0-9]{2}(\\.[0-9]{1,9})?(Z|[+-][0-9]{2}:[0-9]{2})$"' };
                if (vErrors === null) {
                  vErrors = [err137];
                } else {
                  vErrors.push(err137);
                }
                errors++;
              }
              if (!formats0.validate(data59)) {
                const err138 = { instancePath: instancePath + "/pupils/oldest_seen", schemaPath: "#/$defs/time/format", keyword: "format", params: { format: "date-time" }, message: 'must match format "date-time"' };
                if (vErrors === null) {
                  vErrors = [err138];
                } else {
                  vErrors.push(err138);
                }
                errors++;
              }
            } else {
              const err139 = { instancePath: instancePath + "/pupils/oldest_seen", schemaPath: "#/$defs/time/type", keyword: "type", params: { type: "string" }, message: "must be string" };
              if (vErrors === null) {
                vErrors = [err139];
              } else {
                vErrors.push(err139);
              }
              errors++;
            }
          }
          if (data45.failed !== void 0) {
            let data60 = data45.failed;
            if (Array.isArray(data60)) {
              if (data60.length > 100) {
                const err140 = { instancePath: instancePath + "/pupils/failed", schemaPath: "#/properties/pupils/properties/failed/maxItems", keyword: "maxItems", params: { limit: 100 }, message: "must NOT have more than 100 items" };
                if (vErrors === null) {
                  vErrors = [err140];
                } else {
                  vErrors.push(err140);
                }
                errors++;
              }
              const len9 = data60.length;
              for (let i10 = 0; i10 < len9; i10++) {
                let data61 = data60[i10];
                if (data61 && typeof data61 == "object" && !Array.isArray(data61)) {
                  if (data61.external_id === void 0) {
                    const err141 = { instancePath: instancePath + "/pupils/failed/" + i10, schemaPath: "#/properties/pupils/properties/failed/items/required", keyword: "required", params: { missingProperty: "external_id" }, message: "must have required property 'external_id'" };
                    if (vErrors === null) {
                      vErrors = [err141];
                    } else {
                      vErrors.push(err141);
                    }
                    errors++;
                  }
                  for (const key13 in data61) {
                    if (!(key13 === "external_id" || key13 === "started_at")) {
                      const err142 = { instancePath: instancePath + "/pupils/failed/" + i10, schemaPath: "#/properties/pupils/properties/failed/items/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: key13 }, message: "must NOT have additional properties" };
                      if (vErrors === null) {
                        vErrors = [err142];
                      } else {
                        vErrors.push(err142);
                      }
                      errors++;
                    }
                  }
                  if (data61.external_id !== void 0) {
                    let data62 = data61.external_id;
                    if (typeof data62 === "string") {
                      if (func2(data62) > 400) {
                        const err143 = { instancePath: instancePath + "/pupils/failed/" + i10 + "/external_id", schemaPath: "#/$defs/id/maxLength", keyword: "maxLength", params: { limit: 400 }, message: "must NOT have more than 400 characters" };
                        if (vErrors === null) {
                          vErrors = [err143];
                        } else {
                          vErrors.push(err143);
                        }
                        errors++;
                      }
                      if (func2(data62) < 1) {
                        const err144 = { instancePath: instancePath + "/pupils/failed/" + i10 + "/external_id", schemaPath: "#/$defs/id/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" };
                        if (vErrors === null) {
                          vErrors = [err144];
                        } else {
                          vErrors.push(err144);
                        }
                        errors++;
                      }
                    } else {
                      const err145 = { instancePath: instancePath + "/pupils/failed/" + i10 + "/external_id", schemaPath: "#/$defs/id/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                      if (vErrors === null) {
                        vErrors = [err145];
                      } else {
                        vErrors.push(err145);
                      }
                      errors++;
                    }
                  }
                  if (data61.started_at !== void 0) {
                    let data63 = data61.started_at;
                    if (typeof data63 === "string") {
                      if (!pattern6.test(data63)) {
                        const err146 = { instancePath: instancePath + "/pupils/failed/" + i10 + "/started_at", schemaPath: "#/$defs/time/pattern", keyword: "pattern", params: { pattern: "^[0-9]{4}-[0-9]{2}-[0-9]{2}T[0-9]{2}:[0-9]{2}:[0-9]{2}(\\.[0-9]{1,9})?(Z|[+-][0-9]{2}:[0-9]{2})$" }, message: 'must match pattern "^[0-9]{4}-[0-9]{2}-[0-9]{2}T[0-9]{2}:[0-9]{2}:[0-9]{2}(\\.[0-9]{1,9})?(Z|[+-][0-9]{2}:[0-9]{2})$"' };
                        if (vErrors === null) {
                          vErrors = [err146];
                        } else {
                          vErrors.push(err146);
                        }
                        errors++;
                      }
                      if (!formats0.validate(data63)) {
                        const err147 = { instancePath: instancePath + "/pupils/failed/" + i10 + "/started_at", schemaPath: "#/$defs/time/format", keyword: "format", params: { format: "date-time" }, message: 'must match format "date-time"' };
                        if (vErrors === null) {
                          vErrors = [err147];
                        } else {
                          vErrors.push(err147);
                        }
                        errors++;
                      }
                    } else {
                      const err148 = { instancePath: instancePath + "/pupils/failed/" + i10 + "/started_at", schemaPath: "#/$defs/time/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                      if (vErrors === null) {
                        vErrors = [err148];
                      } else {
                        vErrors.push(err148);
                      }
                      errors++;
                    }
                  }
                } else {
                  const err149 = { instancePath: instancePath + "/pupils/failed/" + i10, schemaPath: "#/properties/pupils/properties/failed/items/type", keyword: "type", params: { type: "object" }, message: "must be object" };
                  if (vErrors === null) {
                    vErrors = [err149];
                  } else {
                    vErrors.push(err149);
                  }
                  errors++;
                }
              }
            } else {
              const err150 = { instancePath: instancePath + "/pupils/failed", schemaPath: "#/properties/pupils/properties/failed/type", keyword: "type", params: { type: "array" }, message: "must be array" };
              if (vErrors === null) {
                vErrors = [err150];
              } else {
                vErrors.push(err150);
              }
              errors++;
            }
          }
        } else {
          const err151 = { instancePath: instancePath + "/pupils", schemaPath: "#/properties/pupils/type", keyword: "type", params: { type: "object" }, message: "must be object" };
          if (vErrors === null) {
            vErrors = [err151];
          } else {
            vErrors.push(err151);
          }
          errors++;
        }
      }
      if (data.notice !== void 0) {
        if (!validate42(data.notice, { instancePath: instancePath + "/notice", parentData: data, parentDataProperty: "notice", rootData, dynamicAnchors })) {
          vErrors = vErrors === null ? validate42.errors : vErrors.concat(validate42.errors);
          errors = vErrors.length;
        }
      }
      if (data.test !== void 0) {
        if (true !== data.test) {
          const err152 = { instancePath: instancePath + "/test", schemaPath: "#/properties/test/const", keyword: "const", params: { allowedValue: true }, message: "must be equal to constant" };
          if (vErrors === null) {
            vErrors = [err152];
          } else {
            vErrors.push(err152);
          }
          errors++;
        }
      }
      if (data.extra !== void 0) {
        let data66 = data.extra;
        if (!(data66 && typeof data66 == "object" && !Array.isArray(data66))) {
          const err153 = { instancePath: instancePath + "/extra", schemaPath: "#/$defs/extra/type", keyword: "type", params: { type: "object" }, message: "must be object" };
          if (vErrors === null) {
            vErrors = [err153];
          } else {
            vErrors.push(err153);
          }
          errors++;
        }
      }
    } else {
      const err154 = { instancePath, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" };
      if (vErrors === null) {
        vErrors = [err154];
      } else {
        vErrors.push(err154);
      }
      errors++;
    }
    validate20.errors = vErrors;
    return errors === 0;
  }
  validate20.evaluated = { "props": true, "dynamicProps": false, "dynamicItems": false };
  var check = validate;

  // packages/spec/src/validate.ts
  function validateBatch(data) {
    if (check(data)) return { ok: true, batch: data };
    return {
      ok: false,
      errors: (check.errors ?? []).map((e) => ({
        path: e.instancePath || "/",
        message: [e.message ?? "invalid", e.params && "additionalProperty" in e.params ? String(e.params.additionalProperty) : ""].filter(Boolean).join(": ")
      }))
    };
  }

  // packages/spec/src/b64url.ts
  var KEY_LEN = 32;
  var NONCE_LEN = 24;
  var ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_";
  var B64URL = /^[A-Za-z0-9_-]*$/;
  function unb64url(text2, length, most) {
    if (typeof text2 !== "string" || !B64URL.test(text2) || text2.length % 4 === 1) return null;
    const out = new Uint8Array(Math.floor(text2.length * 3 / 4));
    let bits = 0;
    let acc = 0;
    let n = 0;
    for (const ch of text2) {
      acc = acc << 6 | ALPHABET.indexOf(ch);
      bits += 6;
      if (bits >= 8) {
        bits -= 8;
        out[n++] = acc >> bits & 255;
      }
    }
    if (bits > 0 && (acc & (1 << bits) - 1) !== 0) return null;
    if (length !== void 0 && out.length !== length) return null;
    if (most !== void 0 && out.length > most) return null;
    return out;
  }
  var validKey = (text2) => unb64url(text2, KEY_LEN) !== null;
  var validNonce = (text2) => unb64url(text2, NONCE_LEN) !== null;

  // packages/spec/src/deepLinks.ts
  var MAX_LEN = 2048;
  var KINDS = /* @__PURE__ */ new Set(["lm", "hcp", "pro"]);
  var READ_KINDS = /* @__PURE__ */ new Set(["hcp", "pro"]);
  var CODE = /^[0-9A-Za-z-]{6,64}$/;
  var PROVIDER = /^[a-z][a-z0-9_-]{1,39}$/;
  var MAX_PROVIDERS = 10;
  var TARGET = /^(?:https:\/\/[A-Za-z0-9.-]+(?::\d{1,5})?|http:\/\/(?:localhost|127\.0\.0\.1|\[::1\])(?::\d{1,5})?)(?:\/[A-Za-z0-9._~!$&'()*+,;=:@%/-]*)?$/;
  var SCHEME = /^([a-z][a-z0-9+.-]*):/;
  var NEVER_RETURN = /* @__PURE__ */ new Set(["javascript", "data", "file", "vbscript", "about", "blob", "glmsync"]);
  var LINK = /^glmsync:\/\/(pair|sync|test|read|signin)\/?(?:\?([^#]*))?$/;
  var BAD_ESCAPE = /%(?![0-9A-Fa-f]{2})/;
  var SPACE = /[\s\x1c-\x1f]/;
  function decode(s) {
    return decodeURIComponent(s.replace(/\+/g, " "));
  }
  function params(query2, allowed) {
    const out = /* @__PURE__ */ new Map();
    for (const part of query2 ? query2.split("&") : []) {
      if (!part) continue;
      if (BAD_ESCAPE.test(part)) return "invalid:encoding";
      const eq = part.indexOf("=");
      let key;
      let value;
      try {
        key = decode(eq < 0 ? part : part.slice(0, eq));
        value = decode(eq < 0 ? "" : part.slice(eq + 1));
      } catch {
        return "invalid:encoding";
      }
      if (!allowed.has(key)) continue;
      if (out.has(key)) return `duplicate:${key}`;
      if (!value) return `empty:${key}`;
      out.set(key, value);
    }
    return out;
  }
  function validTarget(url) {
    return url.length <= MAX_LEN && TARGET.test(url);
  }
  function validReturn(url) {
    const m = SCHEME.exec(url);
    if (!m || url.length > MAX_LEN || SPACE.test(url)) return false;
    const scheme = m[1];
    if (NEVER_RETURN.has(scheme)) return false;
    if (scheme === "http") return /^http:\/\/(?:localhost|127\.0\.0\.1|\[::1\])(?::\d{1,5})?(?:\/|$)/.test(url);
    if (scheme === "https") return /^https:\/\/[A-Za-z0-9.-]+(?::\d{1,5})?(?:\/|$)/.test(url);
    return url.startsWith(`${scheme}://`);
  }
  function providersOf(provider) {
    if (provider === void 0 || provider === null) return [];
    const ids2 = provider.split(",");
    if (ids2.length > MAX_PROVIDERS || new Set(ids2).size !== ids2.length || !ids2.every((i) => PROVIDER.test(i))) return null;
    return ids2;
  }
  var PAIR_KEYS = /* @__PURE__ */ new Set(["target", "code", "provider", "kind"]);
  var PAIR_LINK_KEYS = /* @__PURE__ */ new Set(["target", "code", "provider", "kind", "return", "mode", "key", "nonce"]);
  var SIGNIN_KEYS = /* @__PURE__ */ new Set(["target", "provider", "key", "nonce", "return"]);
  var SYNC_KEYS = /* @__PURE__ */ new Set(["target", "return"]);
  var TEST_KEYS = /* @__PURE__ */ new Set(["target", "code"]);
  var READ_KEYS = /* @__PURE__ */ new Set(["kind", "return"]);
  function pair(p) {
    const target = p.get("target");
    const code = p.get("code");
    if (target === void 0) return { ok: false, error: "missing:target" };
    if (code === void 0) return { ok: false, error: "missing:code" };
    if (!validTarget(target)) return { ok: false, error: "invalid:target" };
    if (!CODE.test(code)) return { ok: false, error: "invalid:code" };
    const provider = p.get("provider");
    if (provider !== void 0 && providersOf(provider) === null) return { ok: false, error: "invalid:provider" };
    const kind = p.get("kind");
    if (kind !== void 0 && !KINDS.has(kind)) return { ok: false, error: "invalid:kind" };
    const back = p.get("return");
    if (back !== void 0 && !validReturn(back)) return { ok: false, error: "invalid:return" };
    const mode = p.get("mode");
    if (mode !== void 0) {
      if (mode !== "signin" || (kind ?? "lm") !== "lm") return { ok: false, error: "invalid:mode" };
      if (p.has("key") || p.has("nonce")) {
        const err = keyNonce(p);
        if (err) return { ok: false, error: err };
      }
    } else if (p.has("key") || p.has("nonce")) return { ok: false, error: `unexpected:${p.has("key") ? "key" : "nonce"}` };
    const key = p.get("key");
    const nonce = p.get("nonce");
    return {
      ok: true,
      action: "pair",
      target,
      code,
      ...provider === void 0 ? {} : { provider },
      ...kind === void 0 ? {} : { kind },
      ...back === void 0 ? {} : { return: back },
      ...mode === void 0 ? {} : { mode },
      ...key === void 0 ? {} : { key },
      ...nonce === void 0 ? {} : { nonce }
    };
  }
  function keyNonce(p) {
    for (const k of ["key", "nonce", "return"]) if (!p.has(k)) return `missing:${k}`;
    if (!validKey(p.get("key"))) return "invalid:key";
    if (!validNonce(p.get("nonce"))) return "invalid:nonce";
    return null;
  }
  function signin(p) {
    for (const k of ["provider", "key", "nonce", "return"]) if (!p.has(k)) return { ok: false, error: `missing:${k}` };
    const target = p.get("target");
    if (target !== void 0 && !validTarget(target)) return { ok: false, error: "invalid:target" };
    const provider = p.get("provider");
    if (!PROVIDER.test(provider)) return { ok: false, error: "invalid:provider" };
    const err = keyNonce(p);
    if (err) return { ok: false, error: err };
    const back = p.get("return");
    if (!validReturn(back)) return { ok: false, error: "invalid:return" };
    return { ok: true, action: "signin", ...target === void 0 ? {} : { target }, provider, key: p.get("key"), nonce: p.get("nonce"), return: back };
  }
  function test(p) {
    const target = p.get("target");
    const code = p.get("code");
    if (code === void 0) return { ok: false, error: "missing:code" };
    if (target !== void 0 && !validTarget(target)) return { ok: false, error: "invalid:target" };
    if (!CODE.test(code)) return { ok: false, error: "invalid:code" };
    return { ok: true, action: "test", ...target === void 0 ? {} : { target }, code };
  }
  function parseLink(url) {
    if (typeof url !== "string" || url.length > MAX_LEN) return { ok: false, error: "invalid:link" };
    const m = LINK.exec(url);
    if (!m) return { ok: false, error: "invalid:link" };
    const query2 = m[2] ?? "";
    if (m[1] === "pair") {
      const p2 = params(query2, PAIR_LINK_KEYS);
      return typeof p2 === "string" ? { ok: false, error: p2 } : pair(p2);
    }
    if (m[1] === "signin") {
      const p2 = params(query2, SIGNIN_KEYS);
      return typeof p2 === "string" ? { ok: false, error: p2 } : signin(p2);
    }
    if (m[1] === "test") {
      const p2 = params(query2, TEST_KEYS);
      return typeof p2 === "string" ? { ok: false, error: p2 } : test(p2);
    }
    if (m[1] === "read") {
      const p2 = params(query2, READ_KEYS);
      if (typeof p2 === "string") return { ok: false, error: p2 };
      const kind = p2.get("kind");
      if (kind === void 0) return { ok: false, error: "missing:kind" };
      if (!READ_KINDS.has(kind)) return { ok: false, error: "invalid:kind" };
      const back2 = p2.get("return");
      if (back2 !== void 0 && !validReturn(back2)) return { ok: false, error: "invalid:return" };
      return { ok: true, action: "read", kind, ...back2 === void 0 ? {} : { return: back2 } };
    }
    const p = params(query2, SYNC_KEYS);
    if (typeof p === "string") return { ok: false, error: p };
    const target = p.get("target");
    const back = p.get("return");
    if (target !== void 0 && !validTarget(target)) return { ok: false, error: "invalid:target" };
    if (back !== void 0 && !validReturn(back)) return { ok: false, error: "invalid:return" };
    return {
      ok: true,
      action: "sync",
      ...target === void 0 ? {} : { target },
      ...back === void 0 ? {} : { return: back }
    };
  }
  function parsePairFragment(fragment) {
    if (typeof fragment !== "string" || fragment.length > MAX_LEN) return { ok: false, error: "invalid:link" };
    const p = params(fragment.startsWith("#") ? fragment.slice(1) : fragment, PAIR_KEYS);
    return typeof p === "string" ? { ok: false, error: p } : pair(p);
  }

  // packages/spec/src/testMode.ts
  var TEST_SCENARIO_MAX_BYTES = 64 * 1024 * 1024;
  var TEST_SCENARIO_MAX_LATENCY_S = 60;
  var TEST_SCENARIO_MAX_QUERIES = 50;
  var TEST_SIGNIN_MIN_S = 60;
  var TEST_SIGNIN_MAX_S = 366 * 86400;
  var TEST_CODE_HEADER = "X-Test-Code";
  var TEST_CODE = /^[0-9A-Za-z-]{6,64}$/;
  var PROVIDER2 = /^[a-z][a-z0-9_-]{1,39}$/;
  var SUBJECT = /^[\x21-\x7e]{1,200}$/;
  var QUERY = /^[A-Za-z][A-Za-z0-9_.-]{0,63}$/;
  var CONTROL = /[\x00-\x1f\x7f]/;
  var TIME = /^([0-9]{4})-([0-9]{2})-([0-9]{2})T([0-9]{2}):([0-9]{2}):([0-9]{2})(?:\.([0-9]{1,9}))?(Z|[+-][0-9]{2}:[0-9]{2})$/;
  var isObj = (v) => typeof v === "object" && v !== null && !Array.isArray(v);
  var num = (v) => typeof v === "number" && Number.isFinite(v) ? v : null;
  function daysIn(year, month) {
    if (month === 2) return year % 4 === 0 && year % 100 !== 0 || year % 400 === 0 ? 29 : 28;
    return [4, 6, 9, 11].includes(month) ? 30 : 31;
  }
  function instantMs(v) {
    if (typeof v !== "string") return null;
    const m = TIME.exec(v);
    if (!m) return null;
    const [y, mo, d, h2, mi, se] = [1, 2, 3, 4, 5, 6].map((i) => Number(m[i]));
    if (y < 1 || mo < 1 || mo > 12 || d < 1 || d > daysIn(y, mo) || h2 > 23 || mi > 59 || se > 59) return null;
    const zone = m[8];
    let offset = 0;
    if (zone !== "Z") {
      const zh = Number(zone.slice(1, 3));
      const zm = Number(zone.slice(4, 6));
      if (zh > 23 || zm > 59) return null;
      offset = (zone[0] === "+" ? 1 : -1) * (zh * 60 + zm) * 6e4;
    }
    const at = /* @__PURE__ */ new Date(0);
    at.setUTCFullYear(y, mo - 1, d);
    at.setUTCHours(h2, mi, se, Number((m[7] ?? "0").slice(0, 3).padEnd(3, "0")));
    return at.getTime() - offset;
  }
  function latency(v) {
    if (!isObj(v)) return null;
    const median = num(v.median_s);
    const spread = num(v.spread_s);
    if (median === null || spread === null) return null;
    if (median < 0 || median > TEST_SCENARIO_MAX_LATENCY_S || spread < 0 || spread > TEST_SCENARIO_MAX_LATENCY_S) return null;
    return { median_s: median, spread_s: spread };
  }
  function readTestScenario(answer, now) {
    if (!isObj(answer)) return { ok: false, error: "invalid:scenario" };
    const { name, provider, subject, profile, data } = answer;
    if (typeof name !== "string" || CONTROL.test(name) || !name.replace(/ /g, "")) return { ok: false, error: "invalid:name" };
    const length = Array.from(name).length;
    if (length < 1 || length > 100) return { ok: false, error: "invalid:name" };
    if (typeof provider !== "string" || !PROVIDER2.test(provider)) return { ok: false, error: "invalid:provider" };
    if (typeof subject !== "string" || !SUBJECT.test(subject)) return { ok: false, error: "invalid:subject" };
    if (!isObj(profile)) return { ok: false, error: "invalid:profile" };
    if (!isObj(data)) return { ok: false, error: "invalid:data" };
    const until = instantMs(answer.valid_until);
    if (until === null) return { ok: false, error: "invalid:valid_until" };
    const at = instantMs(now);
    if (at === null || at >= until) return { ok: false, error: "expired" };
    const lat = { queries: {} };
    const raw = answer.latency;
    if (isObj(raw)) {
      const d = latency(raw.default);
      if (d) lat.default = d;
      if (isObj(raw.queries)) {
        for (const [q, v] of Object.entries(raw.queries)) {
          const entry2 = latency(v);
          if (entry2 && QUERY.test(q) && Object.keys(lat.queries).length < TEST_SCENARIO_MAX_QUERIES) lat.queries[q] = entry2;
        }
      }
    }
    const scenario = { name, provider, subject, profile, data, latency: lat, valid_until: answer.valid_until };
    const validS = answer.signin_valid_s;
    if (typeof validS === "number" && Number.isInteger(validS) && validS >= TEST_SIGNIN_MIN_S && validS <= TEST_SIGNIN_MAX_S) scenario.signin_valid_s = validS;
    return { ok: true, scenario };
  }

  // packages/spec/src/wake.ts
  var WAKE_SERVICES = ["expo"];
  var WAKE_ADDRESS_MAX = 256;
  var EXPO = /^(?:ExponentPushToken|ExpoPushToken)\[[A-Za-z0-9_-]{8,200}\]$/;
  var isRecord = (v) => !!v && typeof v === "object" && !Array.isArray(v);
  function readWake(body) {
    if (!isRecord(body)) return null;
    const { service, address } = body;
    if (typeof service !== "string" || !WAKE_SERVICES.includes(service)) return null;
    if (typeof address !== "string" || address.length > WAKE_ADDRESS_MAX || !EXPO.test(address)) return null;
    return { service, address };
  }

  // packages/spec/src/ask.ts
  var ASK_CAUSES = ["wake", "nudge", "link", "page"];
  var ENV_VALUES = {
    os: ["android", "ios", "other"],
    background: ["available", "restricted", "denied"],
    battery: ["optimized", "exempt"],
    push: ["on", "off"],
    power: ["low", "normal"]
  };
  var PLAN_ASKS = ["target"];
  var LED_QUIET = ["timer", "backfill"];
  var OWN_MAX_S = 6 * 3600;
  var PLAN_ID = /^[\x21-\x7e]{1,200}$/;
  var has = (list2, v) => typeof v === "string" && list2.includes(v);
  function one(values) {
    return Array.isArray(values) && values.length === 1 && typeof values[0] === "string" ? values[0] : null;
  }
  function readStopped(values) {
    const v = one(values);
    return v !== null && PLAN_ID.test(v) ? v : null;
  }
  function envParam(env) {
    return Object.keys(ENV_VALUES).filter((k) => has(ENV_VALUES[k], env[k])).map((k) => `${k}:${env[k]}`).join(",");
  }
  function readAsks(v) {
    return has(PLAN_ASKS, v) ? v : null;
  }
  function ledMayAsk(asks, reason, cause) {
    if (readAsks(asks) !== "target") return true;
    return has(ASK_CAUSES, cause) || !has(LED_QUIET, reason);
  }

  // packages/spec/src/plan.ts
  var DAY = 864e5;
  function firstDays(nowMs) {
    const t2 = new Date(nowMs);
    const running = t2.getUTCFullYear() - (t2.getUTCMonth() + 1 >= rules_default.first_season_month ? 0 : 1);
    const start = Date.UTC(running - 1, rules_default.first_season_month - 1, 1);
    const days = Math.floor((nowMs - start) / DAY) + rules_default.window_slack_days;
    return Math.max(rules_default.recent_days, Math.min(rules_default.first_max_days, days));
  }
  var when = (t2) => t2 ? Date.parse(t2) : Number.NaN;
  function inFill(firstSyncAt, now) {
    const first2 = when(firstSyncAt);
    const t2 = when(now);
    if (Number.isNaN(first2) || Number.isNaN(t2)) return false;
    return t2 - first2 >= 0 && t2 - first2 < rules_default.fill_window_s * 1e3;
  }
  function maxSessions(lastSyncAt, reason, firstSyncAt, now) {
    if (reason === "backfill") return inFill(firstSyncAt, now) ? rules_default.fill_chunk_sessions : rules_default.history_chunk_sessions;
    return Number.isNaN(when(lastSyncAt)) ? rules_default.first_max_sessions : rules_default.sync_max_sessions;
  }
  function newRoundShots(lastSyncAt, reason) {
    if (reason === "backfill") return 0;
    return Number.isNaN(when(lastSyncAt)) ? rules_default.first_round_shots : rules_default.sync_round_shots;
  }

  // packages/spec/src/sha256.ts
  var K = [
    1116352408,
    1899447441,
    3049323471,
    3921009573,
    961987163,
    1508970993,
    2453635748,
    2870763221,
    3624381080,
    310598401,
    607225278,
    1426881987,
    1925078388,
    2162078206,
    2614888103,
    3248222580,
    3835390401,
    4022224774,
    264347078,
    604807628,
    770255983,
    1249150122,
    1555081692,
    1996064986,
    2554220882,
    2821834349,
    2952996808,
    3210313671,
    3336571891,
    3584528711,
    113926993,
    338241895,
    666307205,
    773529912,
    1294757372,
    1396182291,
    1695183700,
    1986661051,
    2177026350,
    2456956037,
    2730485921,
    2820302411,
    3259730800,
    3345764771,
    3516065817,
    3600352804,
    4094571909,
    275423344,
    430227734,
    506948616,
    659060556,
    883997877,
    958139571,
    1322822218,
    1537002063,
    1747873779,
    1955562222,
    2024104815,
    2227730452,
    2361852424,
    2428436474,
    2756734187,
    3204031479,
    3329325298
  ];
  function utf8(text2) {
    const out = [];
    for (let i = 0; i < text2.length; i++) {
      let c = text2.charCodeAt(i);
      if (c >= 55296 && c <= 56319 && i + 1 < text2.length) {
        const d = text2.charCodeAt(i + 1);
        if (d >= 56320 && d <= 57343) {
          c = 65536 + (c - 55296 << 10) + (d - 56320);
          i++;
        } else c = 65533;
      } else if (c >= 55296 && c <= 57343) c = 65533;
      if (c < 128) out.push(c);
      else if (c < 2048) out.push(192 | c >> 6, 128 | c & 63);
      else if (c < 65536) out.push(224 | c >> 12, 128 | c >> 6 & 63, 128 | c & 63);
      else out.push(240 | c >> 18, 128 | c >> 12 & 63, 128 | c >> 6 & 63, 128 | c & 63);
    }
    return Uint8Array.from(out);
  }
  var rotr = (x, n) => x >>> n | x << 32 - n;
  function sha256(data) {
    const h2 = [1779033703, 3144134277, 1013904242, 2773480762, 1359893119, 2600822924, 528734635, 1541459225];
    const padded = new Uint8Array(data.length + 9 + 63 >> 6 << 6);
    padded.set(data);
    padded[data.length] = 128;
    const view2 = new DataView(padded.buffer);
    const bits = data.length * 8;
    view2.setUint32(padded.length - 8, Math.floor(bits / 4294967296));
    view2.setUint32(padded.length - 4, bits >>> 0);
    const w = new Array(64).fill(0);
    for (let off = 0; off < padded.length; off += 64) {
      for (let i = 0; i < 16; i++) w[i] = view2.getUint32(off + i * 4);
      for (let i = 16; i < 64; i++) {
        const a2 = w[i - 15];
        const b2 = w[i - 2];
        const s0 = rotr(a2, 7) ^ rotr(a2, 18) ^ a2 >>> 3;
        const s1 = rotr(b2, 17) ^ rotr(b2, 19) ^ b2 >>> 10;
        w[i] = w[i - 16] + s0 + w[i - 7] + s1 >>> 0;
      }
      let [a, b, c, d, e, f, g, hh] = h2;
      for (let i = 0; i < 64; i++) {
        const t1 = hh + (rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25)) + (e & f ^ ~e & g) + K[i] + w[i] >>> 0;
        const t2 = (rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22)) + (a & b ^ a & c ^ b & c) >>> 0;
        hh = g;
        g = f;
        f = e;
        e = d + t1 >>> 0;
        d = c;
        c = b;
        b = a;
        a = t1 + t2 >>> 0;
      }
      const add2 = [a, b, c, d, e, f, g, hh];
      for (let i = 0; i < 8; i++) h2[i] = h2[i] + add2[i] >>> 0;
    }
    const out = new Uint8Array(32);
    const ov = new DataView(out.buffer);
    for (let i = 0; i < 8; i++) ov.setUint32(i * 4, h2[i]);
    return out;
  }

  // packages/spec/src/pupils.ts
  async function emailRef(email) {
    if (typeof email !== "string") return null;
    const e = email.trim().normalize("NFC").toLowerCase();
    if ([...e].length > 320 || /\s/u.test(e)) return null;
    const at = e.lastIndexOf("@");
    if (at <= 0 || at === e.length - 1) return null;
    return [...sha256(utf8(e))].map((b) => b.toString(16).padStart(2, "0")).join("");
  }

  // packages/spec/src/index.ts
  var GUARD_LIMITS = limits_default;
  var PLAN_RULES = rules_default;
  var HCP_CLICKS = Object.freeze({ ...clicks_default, pause_ms: Object.freeze([...clicks_default.pause_ms]) });

  // packages/core/src/values.ts
  var PY_SPACE = "\\t\\n\\v\\f\\r\\x1c-\\x20\\x85\\xa0\\u1680\\u2000-\\u200a\\u2028\\u2029\\u202f\\u205f\\u3000";
  var LEAD = new RegExp(`^[${PY_SPACE}]+`);
  var TRAIL = new RegExp(`[${PY_SPACE}]+$`);
  function strip(s) {
    return s.replace(LEAD, "").replace(TRAIL, "");
  }
  function cut(s, n) {
    if (s.length <= n) return s;
    const points = Array.from(s);
    return points.length <= n ? s : points.slice(0, n).join("");
  }
  function num2(v) {
    return typeof v === "number" && Number.isFinite(v) ? v : null;
  }
  var INT_TEXT = /^[ \t\n\r\f\v]*[+-]?[0-9]{1,9}[ \t\n\r\f\v]*$/;
  function integer(v) {
    if (typeof v === "number") return Number.isFinite(v) && Number.isInteger(v) ? v + 0 : null;
    if (typeof v === "string" && INT_TEXT.test(v)) return Number.parseInt(v.trim(), 10) + 0;
    return null;
  }
  function text(v, n) {
    if (typeof v !== "string") return null;
    const s = strip(v);
    return s ? cut(s, n) : null;
  }
  var TIME2 = /^([0-9]{4})-([0-9]{2})-([0-9]{2})T([0-9]{2}):([0-9]{2}):([0-9]{2})(\.[0-9]{1,9})?(Z|[+-][0-9]{2}:[0-9]{2})?$/;
  function daysIn2(year, month) {
    if (month === 2) return year % 4 === 0 && year % 100 !== 0 || year % 400 === 0 ? 29 : 28;
    return [4, 6, 9, 11].includes(month) ? 30 : 31;
  }
  function when2(v) {
    if (typeof v !== "string") return null;
    const s = strip(v);
    const m = TIME2.exec(s);
    if (!m) return null;
    const [y, mo, d, h2, mi, se] = [1, 2, 3, 4, 5, 6].map((i) => Number(m[i]));
    if (y < 1 || mo < 1 || mo > 12 || d < 1 || d > daysIn2(y, mo) || h2 > 23 || mi > 59 || se > 59) return null;
    const zone = m[8];
    if (zone && zone !== "Z" && (Number(zone.slice(1, 3)) > 23 || Number(zone.slice(4, 6)) > 59)) return null;
    return zone ? s : `${s}Z`;
  }
  function put(out, key, value) {
    if (value === null || value === void 0) return;
    if (typeof value === "object" && !Array.isArray(value) && Object.keys(value).length === 0) return;
    out[key] = value;
  }
  function externalId(v) {
    if (typeof v === "string") {
      const s = strip(v);
      return s ? cut(s, 400) : null;
    }
    if (typeof v === "number" && Number.isSafeInteger(v)) return String(v + 0);
    return null;
  }
  function ms(t2) {
    return t2 ? Date.parse(t2) : Number.NaN;
  }

  // packages/core/src/api.ts
  var CLIENT_KINDS = ["extension", "web", "companion", "cli", "embedded", "other"];
  var PROVIDER_ID = /^[a-z][a-z0-9_-]{1,39}$/;
  var ACCOUNT_REF = /^[A-Za-z0-9_-]{16,128}$/;
  var CAN = ["older_rounds", "sessions_again", "others", "pupils", "pupil_rounds", "delivery", "thin", "pupils_list", "grown", "impact"];
  var MAX_IDS = 2e4;
  var MAX_WANTED = 200;
  var MAX_KNOWN_SHOTS = 300;
  var MAX_OTHERS = 2e3;
  var MAX_PUPILS_KNOWN = 2e3;
  var MAX_PUPILS_SESSIONS = 100;
  var MAX_PUPILS_WANTED = 100;
  var MAX_HINT = 300;
  var MAX_NEW_ROUND_SHOTS = 50;
  var obj = (v) => v && typeof v === "object" && !Array.isArray(v) ? v : null;
  var posInt = (v, min) => typeof v === "number" && Number.isSafeInteger(v) && v >= min ? v : null;
  var str = (v, min, max) => typeof v === "string" && v.length >= min && v.length <= max ? v : null;
  function ids(v) {
    if (!Array.isArray(v)) return [];
    const out = [];
    for (const x of v.slice(0, MAX_IDS)) {
      const id = typeof x === "string" ? externalId(x) : null;
      if (id) out.push(id);
    }
    return out;
  }
  function readPlan(data) {
    const p = obj(data);
    const plan = { due: p?.due === true, known_ids: [], give_up: [], rounds: false, round_shots: false, rounds_wanted: [], sessions_wanted: [], pace: 1 };
    if (!p) return plan;
    if (p.busy === true) {
      plan.busy = true;
      plan.due = false;
      const h3 = obj(p.holder);
      if (h3) {
        const kind = CLIENT_KINDS.find((k) => k === h3.kind) ?? "other";
        const since2 = when2(h3.since);
        plan.holder = since2 ? { kind, since: since2 } : { kind };
      }
    }
    if (p.disconnected === true) {
      plan.disconnected = true;
      plan.due = false;
    }
    if (p.outdated === true) {
      plan.outdated = true;
      plan.due = false;
    }
    if (typeof p.wait_s === "number" && Number.isFinite(p.wait_s) && p.wait_s >= 0) plan.wait_s = p.wait_s;
    if (typeof p.account_ref === "string" && ACCOUNT_REF.test(p.account_ref)) plan.account_ref = p.account_ref;
    const planId = str(p.plan_id, 1, 200);
    if (planId) plan.plan_id = planId;
    const lease = when2(p.lease_until);
    if (lease) plan.lease_until = lease;
    const since = when2(p.since);
    if (since) plan.since = since;
    const max = posInt(p.max_sessions, 0);
    if (max !== null) plan.max_sessions = max;
    plan.known_ids = ids(p.known_ids);
    plan.give_up = ids(p.give_up);
    plan.rounds = p.rounds === true;
    plan.round_shots = p.round_shots === true;
    const newShots = posInt(p.new_round_shots, 0);
    if (newShots !== null) plan.new_round_shots = Math.min(newShots, MAX_NEW_ROUND_SHOTS);
    if (Array.isArray(p.rounds_wanted)) {
      for (const w of p.rounds_wanted.slice(0, MAX_WANTED)) {
        const o = obj(w);
        const id = o && typeof o.external_id === "string" ? externalId(o.external_id) : null;
        if (!o || !id) continue;
        const want = { external_id: id };
        const played = when2(o.played_at);
        if (played) want.played_at = played;
        const newer = posInt(o.newer, 0);
        if (newer !== null) want.newer = newer;
        plan.rounds_wanted.push(want);
      }
    }
    const skip = posInt(p.rounds_skip, 0);
    if (skip !== null) plan.rounds_skip = skip;
    if (Array.isArray(p.sessions_wanted)) {
      for (const w of p.sessions_wanted.slice(0, MAX_WANTED)) {
        const o = obj(w);
        const id = o && typeof o.external_id === "string" ? externalId(o.external_id) : null;
        if (!o || !id) continue;
        const want = { external_id: id };
        const started = when2(o.started_at);
        if (started) want.started_at = started;
        plan.sessions_wanted.push(want);
      }
    }
    if (Array.isArray(p.known_shots)) {
      plan.known_shots = [];
      for (const w of p.known_shots.slice(0, MAX_KNOWN_SHOTS)) {
        const o = obj(w);
        const id = o && typeof o.external_id === "string" ? externalId(o.external_id) : null;
        const shots = o ? posInt(o.shots, 0) : null;
        if (id && shots !== null) plan.known_shots.push({ external_id: id, shots });
      }
    }
    const thin = obj(p.thin);
    const before = thin ? when2(thin.before) : null;
    if (before) plan.thin = { before };
    const othersSince = when2(p.others_since);
    if (othersSince) {
      plan.others_since = othersSince;
      plan.others_ids = ids(Array.isArray(p.others_ids) ? p.others_ids.slice(0, MAX_OTHERS) : []);
    }
    if (p.coach === true) plan.coach = true;
    const pupils = obj(p.pupils);
    const pupilsSince = pupils ? when2(pupils.since) : null;
    const pupilsMax = pupils ? posInt(pupils.max_sessions, 0) : null;
    if (pupils && pupilsSince && pupilsMax !== null) {
      plan.pupils = {
        since: pupilsSince,
        known_ids: ids(Array.isArray(pupils.known_ids) ? pupils.known_ids.slice(0, MAX_PUPILS_KNOWN) : []),
        max_sessions: Math.min(pupilsMax, MAX_PUPILS_SESSIONS)
      };
      const list2 = obj(pupils.list);
      const listSince = list2 ? when2(list2.since) : null;
      if (list2 && listSince) {
        const to = when2(list2.to);
        plan.pupils.list = { since: listSince, ...to ? { to } : {} };
        const wanted = [];
        for (const w of Array.isArray(pupils.wanted) ? pupils.wanted.slice(0, MAX_PUPILS_WANTED) : []) {
          const o = obj(w);
          const id = o?.external_id;
          const ref = o?.ref;
          const started = o ? when2(o.started_at) : null;
          if (typeof id !== "string" || !id || id.length > 400 || typeof ref !== "string" || !ref || ref.length > 400 || !started) continue;
          if (wanted.some((x) => x.external_id === id)) continue;
          const hint = o?.hint;
          wanted.push({
            external_id: id,
            started_at: started,
            ref,
            ...o?.round === true ? { round: true } : {},
            ...typeof hint === "string" && hint && hint.length <= MAX_HINT ? { hint } : {}
          });
        }
        plan.pupils.wanted = wanted;
      }
    }
    if (typeof p.pace === "number" && Number.isFinite(p.pace)) plan.pace = Math.max(0.5, p.pace);
    const h2 = obj(p.history);
    if (h2) {
      plan.history = {};
      if (typeof h2.done === "boolean") plan.history.done = h2.done;
      if (typeof h2.older === "boolean") plan.history.older = h2.older;
      const from2 = when2(h2.from);
      if (from2) plan.history.from = from2;
    }
    const last2 = when2(p.last_import_at);
    if (last2) plan.last_import_at = last2;
    if (p.mode === "signin_only") {
      plan.mode = "signin_only";
      plan.due = false;
    } else if (p.mode === "fetch") plan.mode = "fetch";
    const asks = readAsks(p.asks);
    if (asks) plan.asks = asks;
    return plan;
  }
  var MIN_BATCH_BYTES = 65536;
  function readLimits(data) {
    const l = obj(data);
    if (!l) return null;
    const keys = ["max_bytes", "max_sessions", "max_shots", "max_rounds", "max_round_shots"];
    const out = {};
    for (const k of keys) {
      const v = posInt(l[k], 1);
      if (v === null) return null;
      out[k] = v;
    }
    if (out.max_bytes < MIN_BATCH_BYTES) return null;
    return out;
  }
  function readReturnPrefixes(v) {
    return (Array.isArray(v) ? v : []).slice(0, 10).filter((x) => typeof x === "string" && x.length >= 4 && x.length <= 200).filter((x) => (x.endsWith("/") || x.endsWith("://")) && validReturn(x));
  }
  function readPairing(data, base, provider, now) {
    const p = obj(data);
    const token = str(p?.token, 32, 256);
    const salt = str(p?.account_salt, 16, 128);
    const target = obj(p?.target);
    const name = str(target?.name, 1, 100);
    const limits = readLimits(p?.limits);
    if (!p || !token || !salt || !name || !limits) return null;
    const prefixes = readReturnPrefixes(target?.return_prefixes);
    const pairing = {
      base,
      token,
      provider,
      target: { name, return_prefixes: prefixes },
      account_salt: salt,
      limits,
      paired_at: new Date(now).toISOString()
    };
    if (typeof p.account_ref === "string" && ACCOUNT_REF.test(p.account_ref)) pairing.account_ref = p.account_ref;
    return pairing;
  }
  function readImportResult(data) {
    const r = obj(data);
    if (!r) return null;
    const n = (k) => posInt(r[k], 0);
    const [sessions, shots, rounds, roundShots2, duplicates] = [n("sessions"), n("shots"), n("rounds"), n("round_shots"), n("duplicates")];
    if (sessions === null || shots === null || rounds === null || roundShots2 === null || duplicates === null) return null;
    const out = { sessions, shots, rounds, round_shots: roundShots2, duplicates };
    const notStored = ids(r.not_stored);
    if (notStored.length) out.not_stored = notStored;
    return out;
  }
  function readStatus(data) {
    const s = obj(data);
    const name = str(obj(s?.target)?.name, 1, 100);
    if (!s || !name || typeof s.connected !== "boolean") return null;
    const out = { target: { name }, connected: s.connected };
    if (typeof s.provider === "string" && PROVIDER_ID.test(s.provider)) out.provider = s.provider;
    if (typeof s.account_ref === "string" && ACCOUNT_REF.test(s.account_ref)) out.account_ref = s.account_ref;
    const last2 = when2(s.last_import_at);
    if (last2) out.last_import_at = last2;
    const t2 = obj(s.token);
    if (t2) {
      const token = {};
      const created = when2(t2.created_at);
      const used = when2(t2.last_used_at);
      if (created) token.created_at = created;
      if (used) token.last_used_at = used;
      out.token = token;
    }
    return out;
  }
  function emptyResult() {
    return { sessions: 0, shots: 0, rounds: 0, round_shots: 0, duplicates: 0 };
  }
  function addResults(a, b) {
    const out = {
      sessions: a.sessions + b.sessions,
      shots: a.shots + b.shots,
      rounds: a.rounds + b.rounds,
      round_shots: a.round_shots + b.round_shots,
      duplicates: a.duplicates + b.duplicates
    };
    const notStored = [...a.not_stored ?? [], ...b.not_stored ?? []];
    if (notStored.length) out.not_stored = notStored;
    return out;
  }

  // packages/core/src/errors.ts
  var GlmsError = class extends Error {
    name = "GlmsError";
  };
  var ProviderError = class extends GlmsError {
    name = "ProviderError";
  };
  var ProviderAuthError = class extends ProviderError {
    name = "ProviderAuthError";
  };
  var ProviderBlockedError = class extends ProviderError {
    name = "ProviderBlockedError";
  };
  var ProviderUnavailableError = class extends ProviderError {
    constructor(message, retryAfterS2 = null) {
      super(message);
      this.retryAfterS = retryAfterS2;
    }
    retryAfterS;
    name = "ProviderUnavailableError";
  };
  var GuardLimitError = class extends GlmsError {
    constructor(reasons, until) {
      super(`The load guard holds requests for now (${reasons.join(", ")}).`);
      this.reasons = reasons;
      this.until = until;
    }
    reasons;
    until;
    name = "GuardLimitError";
  };
  var GuardStorageError = class extends GlmsError {
    name = "GuardStorageError";
  };
  var Cancelled = class extends GlmsError {
    name = "Cancelled";
    constructor(message = "Stopped.") {
      super(message);
    }
  };
  var TargetError = class extends GlmsError {
    constructor(code, message, status = 0, retryAfterS2 = null) {
      super(message);
      this.code = code;
      this.status = status;
      this.retryAfterS = retryAfterS2;
    }
    code;
    status;
    retryAfterS;
    name = "TargetError";
  };
  var InvalidBatchError = class extends GlmsError {
    name = "InvalidBatchError";
  };
  function stopsTheFetch(e) {
    return e instanceof ProviderAuthError || e instanceof ProviderBlockedError || e instanceof ProviderUnavailableError || e instanceof GuardLimitError || e instanceof GuardStorageError || e instanceof Cancelled || !(e instanceof ProviderError);
  }
  function stoodNotice(until) {
    return { code: "guard_limit", message: "The device held this app still in a request; it asks again after a pause.", ...until ? { until } : {} };
  }
  function noticeFor(e, now) {
    const iso = (t2) => new Date(t2).toISOString();
    if (e instanceof ProviderAuthError) return { code: "auth_expired", message: "Sign in to the provider again." };
    if (e instanceof GuardLimitError) {
      const until = e.until !== null && e.until > now ? iso(e.until) : void 0;
      return {
        code: "guard_limit",
        message: "Enough asked of the provider for now; it goes on later by itself.",
        ...until ? { until } : {}
      };
    }
    if (e instanceof GuardStorageError) return { code: "guard_limit", message: "The request counts could not be kept on this device." };
    if (e instanceof ProviderBlockedError) return { code: "provider_blocked", message: "The provider could not be reached from here." };
    if (e instanceof ProviderUnavailableError) {
      const wait2 = e.retryAfterS !== null && e.retryAfterS > 0 ? iso(now + e.retryAfterS * 1e3) : void 0;
      return { code: "provider_unavailable", message: "The provider is not answering properly right now.", ...wait2 ? { until: wait2 } : {} };
    }
    return { code: "partial", message: "Not everything could be fetched this time." };
  }

  // packages/core/src/sha256.ts
  function utf8Length(text2) {
    let n = 0;
    for (let i = 0; i < text2.length; i++) {
      const c = text2.charCodeAt(i);
      if (c < 128) n += 1;
      else if (c < 2048) n += 2;
      else if (c >= 55296 && c <= 56319 && i + 1 < text2.length && (text2.charCodeAt(i + 1) & 64512) === 56320) {
        n += 4;
        i++;
      } else n += 3;
    }
    return n;
  }
  var B64 = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_";
  function base64url(bytes2) {
    let out = "";
    for (let i = 0; i < bytes2.length; i += 3) {
      const n = bytes2[i] << 16 | (bytes2[i + 1] ?? 0) << 8 | (bytes2[i + 2] ?? 0);
      out += B64[n >> 18 & 63] + B64[n >> 12 & 63];
      if (i + 1 < bytes2.length) out += B64[n >> 6 & 63];
      if (i + 2 < bytes2.length) out += B64[n & 63];
    }
    return out;
  }
  function accountRefOf(salt, provider, subject) {
    return base64url(sha256(utf8(`olmd-account-v1|${salt}|${provider}|${subject}`)));
  }

  // packages/core/src/batch.ts
  var GROUPS = /* @__PURE__ */ new Set(["ball", "club_delivery", "flight", "target", "location", "stats"]);
  var OPTIONAL_TOP = /* @__PURE__ */ new Set(["generator", "sync", "failed", "progress", "pupils", "notice", "extra"]);
  function clean(input) {
    const batch = JSON.parse(JSON.stringify(input));
    let dropped = 0;
    for (let pass = 0; pass < 6; pass++) {
      const v2 = validateBatch(batch);
      if (v2.ok) return { batch, dropped };
      const gone = /* @__PURE__ */ new Set();
      const failed = [];
      const pupilsFailed = [];
      for (const err of v2.errors) {
        const p = err.path.split("/").slice(1);
        const at = (n) => {
          let x = batch;
          for (const k2 of p.slice(0, n)) x = x?.[k2];
          return x;
        };
        const inSession = (from2, failedTo) => {
          const [sub2, k2, group2, field] = p.slice(from2);
          const s = at(from2);
          if (sub2 === "shots" && k2 !== void 0 && group2 !== void 0 && GROUPS.has(group2) && field !== void 0) {
            const g = at(from2 + 3);
            if (g && typeof g === "object") delete g[field];
          } else if (sub2 === "shots" && k2 !== void 0) gone.add(at(from2 + 2));
          else if (sub2 === "location" || sub2 === "kind_raw" || sub2 === "extra" || sub2 === "started_at" || sub2 === "device") {
            if (s) delete s[sub2];
          } else if (s) {
            gone.add(s);
            if (typeof s.external_id === "string" && s.external_id && s.external_id.length <= 400) failedTo.push({ external_id: s.external_id });
          }
        };
        const inRound = (from2, pupil) => {
          const [sub2, k2, group2] = p.slice(from2);
          const r = at(from2);
          if (sub2 === "shots" && k2 !== void 0 && group2 !== void 0 && group2 !== "hole" && group2 !== "number") {
            const shot = at(from2 + 2);
            if (shot) delete shot[group2];
          } else if (sub2 === "shots" && k2 !== void 0) gone.add(at(from2 + 2));
          else if (sub2 === "shots" && r && !pupil) delete r.shots;
          else if (sub2 === "holes" && k2 !== void 0) gone.add(at(from2 + 2));
          else if (sub2 === "stats" && k2 !== void 0 && r?.stats) delete r.stats[k2];
          else if (sub2 !== void 0 && sub2 !== "external_id" && sub2 !== "shots" && r) delete r[sub2];
          else if (r) {
            gone.add(r);
            if (pupil && typeof r.external_id === "string" && r.external_id && r.external_id.length <= 400) pupilsFailed.push({ external_id: r.external_id });
          }
        };
        const [top, i, sub, k, group] = p;
        if (top === "sessions" && i !== void 0) inSession(2, failed);
        else if (top === "pupils" && i === "people" && sub !== void 0) {
          const person = at(3);
          if (k === "sessions" && group !== void 0) inSession(5, pupilsFailed);
          else if (k === "rounds" && group !== void 0) inRound(5, true);
          else if ((k === "name" || k === "email_ref") && person) delete person[k];
          else gone.add(person);
        } else if (top === "pupils" && i === "listed" && sub !== void 0) {
          gone.add(at(3));
        } else if (top === "rounds" && i !== void 0) inRound(2, false);
        else if (top === "failed" && i !== void 0) gone.add(at(2));
        else if (top === "progress" && i === "requests" && batch.progress) {
          delete batch.progress.requests;
          if (isEmpty(batch.progress)) delete batch.progress;
        } else if (top !== void 0 && OPTIONAL_TOP.has(top)) delete batch[top];
        else throw new InvalidBatchError(`Not an olmd/1 batch: ${err.path} ${err.message}`);
        dropped += 1;
      }
      const keep = (xs) => (xs ?? []).filter((x) => !gone.has(x));
      batch.sessions = keep(batch.sessions);
      for (const s of batch.sessions) {
        s.shots = keep(s.shots);
        for (const shot of s.shots) for (const g of GROUPS) if (isEmpty(shot[g])) delete shot[g];
      }
      const keepRounds = (rounds) => {
        const kept = keep(rounds);
        for (const r of kept) {
          if (r.shots) r.shots = keep(r.shots);
          if (r.holes) {
            r.holes = keep(r.holes);
            if (!r.holes.length) delete r.holes;
          }
          if (isEmpty(r.stats)) delete r.stats;
        }
        return kept;
      };
      batch.rounds = keepRounds(batch.rounds);
      if (batch.failed) batch.failed = keep(batch.failed);
      if (failed.length) batch.failed = [...batch.failed ?? [], ...failed];
      if (batch.pupils) {
        batch.pupils.people = keep(batch.pupils.people);
        for (const person of batch.pupils.people) {
          person.sessions = keep(person.sessions);
          for (const s of person.sessions) {
            s.shots = keep(s.shots);
            for (const shot of s.shots) for (const g of GROUPS) if (isEmpty(shot[g])) delete shot[g];
          }
          if (person.rounds) {
            person.rounds = keepRounds(person.rounds);
            if (!person.rounds.length) delete person.rounds;
          }
        }
        if (batch.pupils.failed) batch.pupils.failed = keep(batch.pupils.failed);
        if (batch.pupils.listed) batch.pupils.listed = keep(batch.pupils.listed);
        if (pupilsFailed.length) batch.pupils.failed = [...batch.pupils.failed ?? [], ...pupilsFailed].slice(0, 100);
      }
    }
    const v = validateBatch(batch);
    if (!v.ok) throw new InvalidBatchError(`Not an olmd/1 batch: ${v.errors.map((e) => `${e.path} ${e.message}`).join("; ")}`);
    return { batch, dropped };
  }
  var isEmpty = (v) => !!v && typeof v === "object" && !Array.isArray(v) && Object.keys(v).length === 0;
  var bytes = (v) => utf8Length(JSON.stringify(v));
  function split(batch, limits) {
    const { sessions, rounds, failed, progress, notice, sync: sync2, pupils, ...head } = batch;
    const tail = {};
    const extraFailed = [];
    let leftOut = 0;
    const base = () => ({ ...head, sessions: [], rounds: [] });
    const parts = [];
    let cur = base();
    let size = 0;
    let shots = 0;
    let roundShots2 = 0;
    const room = () => Math.max(limits.max_bytes - 2048, limits.max_bytes * 0.8);
    const startSize = () => bytes(base());
    size = startSize();
    let pupilSessions = 0;
    let pupilRounds = 0;
    const flush = () => {
      if (cur.sessions.length || cur.rounds.length || cur.pupils) parts.push(cur);
      cur = base();
      size = startSize();
      shots = 0;
      roundShots2 = 0;
      pupilSessions = 0;
      pupilRounds = 0;
    };
    for (const s0 of sessions) {
      const s = s0.shots.length > limits.max_shots ? { ...s0, shots: s0.shots.slice(0, limits.max_shots) } : s0;
      const b = bytes(s) + 1;
      if (startSize() + b > room()) {
        leftOut += 1;
        extraFailed.push({ external_id: s.external_id, ...s.started_at ? { started_at: s.started_at } : {} });
        continue;
      }
      if (cur.sessions.length + 1 > limits.max_sessions || shots + s.shots.length > limits.max_shots || size + b > room()) flush();
      cur.sessions.push(s);
      size += b;
      shots += s.shots.length;
    }
    for (const r0 of rounds) {
      let r = r0;
      if (r.shots && r.shots.length > limits.max_round_shots) {
        const { shots: _, ...rest2 } = r;
        r = rest2;
        leftOut += 1;
      }
      const n = r.shots?.length ?? 0;
      let b = bytes(r) + 1;
      if (startSize() + b > room() && r.shots) {
        const { shots: _, ...rest2 } = r;
        r = rest2;
        b = bytes(r) + 1;
        leftOut += 1;
      }
      if (startSize() + b > room()) {
        leftOut += 1;
        continue;
      }
      const rn = r.shots ? n : 0;
      if (cur.rounds.length + 1 > limits.max_rounds || roundShots2 + rn > limits.max_round_shots || size + b > room()) flush();
      cur.rounds.push(r);
      size += b;
      roundShots2 += rn;
    }
    const pupilsFailed = [];
    const mineIn = (person, fresh) => {
      cur.pupils ??= { people: [] };
      let mine = cur.pupils.people.find((x) => x.ref === person.ref);
      if (!mine) {
        mine = { ...person, sessions: [] };
        cur.pupils.people.push(mine);
        size += fresh;
      }
      return mine;
    };
    if (pupils) {
      for (const { sessions: own, rounds: ownRounds, ...person } of pupils.people) {
        for (const s0 of own) {
          const s = s0.shots.length > limits.max_shots ? { ...s0, shots: s0.shots.slice(0, limits.max_shots) } : s0;
          const b = bytes(s) + 1;
          const fresh = bytes(person) + 40;
          if (startSize() + fresh + b > room()) {
            leftOut += 1;
            pupilsFailed.push({ external_id: s.external_id, ...s.started_at ? { started_at: s.started_at } : {} });
            continue;
          }
          const inPart = cur.pupils?.people.find((x) => x.ref === person.ref);
          const add2 = b + (inPart ? 0 : fresh);
          if (cur.sessions.length + pupilSessions + 1 > limits.max_sessions || shots + s.shots.length > limits.max_shots || size + add2 > room()) flush();
          mineIn(person, fresh).sessions.push(s);
          size += b;
          shots += s.shots.length;
          pupilSessions += 1;
        }
        for (const r of ownRounds ?? []) {
          const b = bytes(r) + 1;
          const fresh = bytes(person) + 60;
          const n = r.shots?.length ?? 0;
          if (startSize() + fresh + b > room() || n > limits.max_round_shots) {
            leftOut += 1;
            pupilsFailed.push({ external_id: r.external_id, ...r.played_at ? { started_at: r.played_at } : {} });
            continue;
          }
          const inPart = cur.pupils?.people.find((x) => x.ref === person.ref);
          const add2 = b + (inPart ? 0 : fresh);
          if (cur.rounds.length + pupilRounds + 1 > limits.max_rounds || roundShots2 + n > limits.max_round_shots || size + add2 > room()) flush();
          const mine = mineIn(person, fresh);
          (mine.rounds ??= []).push(r);
          size += b;
          roundShots2 += n;
          pupilRounds += 1;
        }
      }
    }
    for (const item of pupils?.listed ?? []) {
      const b = bytes(item) + 1;
      if (size + b + 64 > room()) flush();
      cur.pupils ??= { people: [] };
      (cur.pupils.listed ??= []).push(item);
      size += b + (cur.pupils.listed.length === 1 ? 64 : 0);
    }
    const allFailed = [...failed ?? [], ...extraFailed];
    if (allFailed.length) tail.failed = allFailed;
    if (progress) tail.progress = progress;
    if (notice) tail.notice = notice;
    if (sync2) tail.sync = sync2;
    if (pupils) {
      const { people, failed: pf, listed: _listed, ...flags } = pupils;
      const named2 = people.filter((x) => !parts.some((pt) => pt.pupils?.people.some((y) => y.ref === x.ref)) && !cur.pupils?.people.some((y) => y.ref === x.ref));
      const allPf = [...pf ?? [], ...pupilsFailed].slice(0, 100);
      tail.pupils = { people: named2.map(({ sessions: _, rounds: __, ...x }) => ({ ...x, sessions: [] })), ...flags, ...allPf.length ? { failed: allPf } : {} };
      if (pupilsFailed.length) tail.pupils.more = true;
    }
    if (bytes(tail) + size > limits.max_bytes) flush();
    if (tail.pupils && cur.pupils) {
      const { people, ...flags } = tail.pupils;
      cur.pupils = { ...cur.pupils, ...flags, people: [...cur.pupils.people, ...people] };
      delete tail.pupils;
    }
    Object.assign(cur, tail);
    parts.push(cur);
    return { parts, left_out: leftOut };
  }

  // packages/core/src/clubs.ts
  var UNKNOWN_CLUB = "unknown";
  var CLUB_PATTERNS = [
    // "d": some monitors write the driver as one letter.
    [/^(driver|dr|d|1 ?w|1 ?wood|wood ?1|1 ?(?:er )?holz|holz ?1|madera ?1|hout ?1|1 ?hout)$/, "Dr"],
    [/^(putter|pt)$/, "Putter"],
    // A wedge's name alone ("Pitching", "Sand") or with a letter ("S Wedge"), as some monitors shorten it.
    [/^(pw|pitching ?wedge|pitching|p ?wedge|p)$/, "PW"],
    // AW and UW are GW: which of a player's wedges they mean is the target's question, not a code.
    [/^(gw|aw|uw|gap ?wedge|approach ?wedge|gap|approach|g ?wedge|a ?wedge)$/, "GW"],
    [/^(sw|sand ?wedge|sand|s ?wedge|s)$/, "SW"],
    [/^(lw|lob ?wedge|low ?wedge|lob|l ?wedge|l)$/, "LW"]
    // "low": how dictation hears "lob"
  ];
  var KINDS2 = "fairway wood|fairway|fwy|fw|w|wood|holz|madera|hout|hyb|hybrid|hy|h|híbrido|hibrido|rescue|driving iron|utility iron|utility|util|ut|u|di|i|iron|eisen|hierro|ijzer";
  var NUMBERED = new RegExp(`^(?:([0-9]{1,2}) ?(?:er )?(${KINDS2})|(${KINDS2}) ?([0-9]{1,2})|([0-9]{1,2}) ?er)$`);
  var WEDGE_DEG = /^(?:([0-9]{2}) ?(?:°|deg|degree|grad)?(?: ?wedge)?|wedge ?([0-9]{2}) ?(?:°|deg|degree|grad)?)$/;
  var WEDGE_NAMES = "(?:pw|gw|aw|uw|sw|lw|pitching|gap|approach|sand|lob)(?: ?wedge)?";
  var DEG = "(?:°|deg|degree|grad)?";
  var NAMED_DEG = new RegExp(`^(?:([0-9]{2}) ?${DEG} ?${WEDGE_NAMES}|${WEDGE_NAMES} ?([0-9]{2}) ?${DEG})$`);
  var NO_CLUB = /* @__PURE__ */ new Set(["", "unknown", "unbekannt", "none", "null", "n/a", "na", "?", "-", "kein", "no club", "other", "sonstige"]);
  var WOODS = /* @__PURE__ */ new Set(["w", "wood", "holz", "madera", "hout", "fw", "fwy", "fairway", "fairway wood"]);
  var HYBRIDS = /* @__PURE__ */ new Set(["h", "hy", "hyb", "hybrid", "híbrido", "hibrido", "rescue"]);
  function isUnknownClub(club) {
    return club === null || club === void 0 || NO_CLUB.has(strip(club).toLowerCase());
  }
  function normalizeClub(raw) {
    if (isUnknownClub(raw)) return UNKNOWN_CLUB;
    const s = strip(raw).toLowerCase().replace(/-/g, " ").replace(/_/g, " ").replace(/[ \t\n\r\f\v]+/g, " ");
    for (const [pattern, code] of CLUB_PATTERNS) if (pattern.test(s)) return code;
    const m = NUMBERED.exec(s);
    if (m) {
      const n = m[1] ?? m[4] ?? m[5];
      const kind = m[2] ?? m[3] ?? "i";
      if (WOODS.has(kind)) return `${n}W`;
      if (HYBRIDS.has(kind)) return `${n}H`;
      if (Number(n) >= 40) return `${n}°`;
      return `${n}i`;
    }
    for (const pattern of [WEDGE_DEG, NAMED_DEG]) {
      const w = pattern.exec(s);
      if (!w) continue;
      const loft = w[1] ?? w[2];
      if (Number(loft) >= 40 && Number(loft) <= 70) return `${loft}°`;
    }
    return strip(raw);
  }
  var lower = (c) => c >= "a" && c <= "z";
  var upper = (c) => c >= "A" && c <= "Z";
  var digit = (c) => c >= "0" && c <= "9";
  function splitCamel(s) {
    let out = "";
    for (let i = 0; i < s.length; i++) {
      const c = s[i];
      const prev = i > 0 ? s[i - 1] : "";
      if (lower(prev) && (upper(c) || digit(c)) || digit(prev) && (lower(c) || upper(c))) out += " ";
      out += c;
    }
    return out;
  }
  function camelClub(raw) {
    if (typeof raw !== "string" || !strip(raw)) return UNKNOWN_CLUB;
    return normalizeClub(splitCamel(strip(raw)));
  }

  // packages/core/src/storage.ts
  var MemoryStorage = class {
    data = /* @__PURE__ */ new Map();
    async get(key) {
      return this.data.get(key) ?? null;
    }
    async set(key, value) {
      this.data.set(key, value);
    }
    async remove(key) {
      this.data.delete(key);
    }
  };
  async function readJson(storage2, key) {
    const raw = await storage2.get(key);
    if (raw === null) return null;
    try {
      return JSON.parse(raw);
    } catch {
      return void 0;
    }
  }

  // packages/core/src/file.ts
  var DAY2 = 864e5;
  var MAX_IDS2 = 2e4;
  var KEY = "glmsync/cursor/";
  function randomSalt(randomBytes) {
    const bytes2 = randomBytes ? randomBytes(24) : (() => {
      const c = globalThis.crypto;
      if (!c?.getRandomValues) throw new Error("No random source in this environment: pass randomBytes.");
      return c.getRandomValues(new Uint8Array(24));
    })();
    return base64url(bytes2);
  }
  function readCursor(v) {
    if (!v || typeof v !== "object") return null;
    const c = v;
    const h2 = c.history;
    if (c.v !== 1 || typeof c.salt !== "string" || c.salt.length < 16 || !c.ids || typeof c.ids !== "object") return null;
    if (!(c.last_at === null || typeof c.last_at === "string") || !h2 || typeof h2 !== "object") return null;
    const ids2 = {};
    for (const [k, t2] of Object.entries(c.ids)) ids2[k] = typeof t2 === "string" ? t2 : null;
    const out = { v: 1, salt: c.salt, last_at: c.last_at, ids: ids2, history: { started: h2.started === true, done: h2.done === true } };
    if (typeof h2.oldest_seen === "string") out.history.oldest_seen = h2.oldest_seen;
    return out;
  }
  var Cursor = class _Cursor {
    constructor(storage2, key, data, randomBytes) {
      this.storage = storage2;
      this.key = key;
      this.data = data;
      this.randomBytes = randomBytes;
    }
    storage;
    key;
    data;
    randomBytes;
    /** `name`: which target and provider, e.g. "file:trackman". A cursor that can't be read starts afresh. */
    static async open(storage2, name, randomBytes) {
      const key = KEY + name;
      const data = readCursor(await readJson(storage2, key));
      return new _Cursor(storage2, key, data ?? _Cursor.fresh(randomBytes), randomBytes);
    }
    static fresh(randomBytes) {
      return { v: 1, salt: randomSalt(randomBytes), last_at: null, ids: {}, history: { started: false, done: false } };
    }
    /** The ids played since `since` (and those without a time). */
    knownSince(since) {
      const from2 = since ? ms(since) : Number.NEGATIVE_INFINITY;
      return Object.entries(this.data.ids).filter(([, t2]) => t2 === null || !(ms(t2) < from2)).map(([id]) => id);
    }
    /** A batch was delivered. */
    record(batch, reason, at) {
      for (const s of batch.sessions) this.data.ids[s.external_id] = s.started_at ?? null;
      for (const r of batch.rounds) {
        if (r.shots) this.data.ids[r.external_id] = r.played_at ?? this.data.ids[r.external_id] ?? null;
      }
      const entries = Object.entries(this.data.ids);
      if (entries.length > MAX_IDS2) {
        entries.sort(([, a], [, b]) => (ms(b) || 0) - (ms(a) || 0));
        this.data.ids = Object.fromEntries(entries.slice(0, MAX_IDS2));
      }
      if (reason === "backfill") {
        this.data.history.started = true;
        if (batch.progress?.more_available === false) this.data.history.done = true;
        const oldest = batch.progress?.oldest_seen;
        if (oldest && !(ms(this.data.history.oldest_seen) <= ms(oldest))) this.data.history.oldest_seen = oldest;
      } else if (reason !== null) this.data.last_at = new Date(at).toISOString();
    }
    async save() {
      await this.storage.set(this.key, JSON.stringify(this.data));
    }
    /** Start afresh, with a new salt. */
    async reset() {
      await this.storage.remove(this.key);
      this.data = _Cursor.fresh(this.randomBytes);
    }
  };
  var pad = (n) => String(n).padStart(2, "0");
  var FileTarget = class _FileTarget {
    constructor(cursor, opts) {
      this.cursor = cursor;
      this.opts = opts;
    }
    cursor;
    opts;
    name = "File";
    limits = {
      max_bytes: 256 * 1024 * 1024,
      max_sessions: 1e5,
      max_shots: 1e7,
      max_rounds: 1e5,
      max_round_shots: 1e7
    };
    reason = null;
    static async open(opts) {
      return new _FileTarget(await Cursor.open(opts.storage, `file:${opts.provider}`, opts.randomBytes), opts);
    }
    get salt() {
      return this.cursor.data.salt;
    }
    now() {
      return (this.opts.now ?? Date.now)();
    }
    async plan(_provider, reason, _client) {
      const now = this.now();
      const plan = { due: false, known_ids: [], give_up: [], rounds: false, round_shots: false, rounds_wanted: [], sessions_wanted: [], pace: 1 };
      const h2 = this.cursor.data.history;
      if (reason === "backfill") {
        if (h2.done) return { ...plan, history: { done: true } };
        const since2 = new Date(now - PLAN_RULES.history_days * DAY2).toISOString();
        this.reason = reason;
        return {
          ...plan,
          due: true,
          plan_id: `file-${now}`,
          since: since2,
          max_sessions: PLAN_RULES.history_chunk_sessions,
          known_ids: this.cursor.knownSince(null),
          // The scorecards are listed with the first chunk; later chunks need them no more.
          rounds: !h2.started,
          round_shots: !h2.started,
          history: { done: false }
        };
      }
      if (reason !== "manual") return plan;
      const last2 = this.cursor.data.last_at;
      const days = last2 ? Math.min(PLAN_RULES.max_window_days, Math.ceil((now - ms(last2)) / DAY2) + PLAN_RULES.window_slack_days) : firstDays(now);
      const since = new Date(now - days * DAY2).toISOString();
      this.reason = reason;
      return {
        ...plan,
        due: true,
        plan_id: `file-${now}`,
        since,
        max_sessions: maxSessions(last2, reason),
        known_ids: this.cursor.knownSince(since),
        rounds: true,
        round_shots: true,
        new_round_shots: newRoundShots(last2, reason)
      };
    }
    async import(batch) {
      const now = new Date(this.now());
      const stamp = `${now.getUTCFullYear()}${pad(now.getUTCMonth() + 1)}${pad(now.getUTCDate())}-${pad(now.getUTCHours())}${pad(now.getUTCMinutes())}${pad(now.getUTCSeconds())}`;
      const { sync: _, ...file } = batch;
      await this.opts.write({ name: `olmd-${batch.provider}-${stamp}.json`, text: `${JSON.stringify(file, null, 2)}
` });
      const known = new Set(Object.keys(this.cursor.data.ids));
      const result = { sessions: 0, shots: 0, rounds: 0, round_shots: 0, duplicates: 0 };
      for (const s of batch.sessions) {
        if (known.has(s.external_id)) result.duplicates += 1;
        else {
          result.sessions += 1;
          result.shots += s.shots.length;
        }
      }
      for (const r of batch.rounds) {
        if (known.has(r.external_id)) result.duplicates += 1;
        else result.rounds += 1;
        if (r.shots) result.round_shots += 1;
      }
      this.cursor.record(batch, this.reason, this.now());
      await this.cursor.save();
      return result;
    }
    /** Start afresh: the next file brings everything again (with a new salt). */
    async forget() {
      await this.cursor.reset();
    }
  };

  // packages/core/src/http.ts
  var TransportError = class extends Error {
    constructor(kind, message) {
      super(message);
      this.kind = kind;
    }
    kind;
  };
  var TIMEOUT_MS = 3e4;
  var STOOD_MS = TIMEOUT_MS + 15e3;
  var MAX_BODY = 32 * 1024 * 1024;
  function retryAfterS(value, now) {
    if (!value) return null;
    const v = value.trim();
    if (/^[0-9]+(\.[0-9]+)?$/.test(v)) return Number(v);
    const at = Date.parse(v);
    return Number.isFinite(at) ? Math.max(0, (at - now) / 1e3) : null;
  }
  function defaultFetch() {
    const f = globalThis.fetch;
    if (typeof f !== "function") throw new Error("No fetch in this environment: pass one.");
    return f.bind(globalThis);
  }
  async function exchange(fetchImpl, url, init, opts = {}) {
    const { signal } = opts;
    const max = opts.maxBytes ?? MAX_BODY;
    if (signal?.aborted) throw new Cancelled();
    const ctrl = new AbortController();
    let late = false;
    const timer = setTimeout(() => {
      late = true;
      ctrl.abort();
    }, opts.timeoutMs ?? TIMEOUT_MS);
    const onStop = () => ctrl.abort();
    signal?.addEventListener("abort", onStop);
    const fail = (e) => {
      if (signal?.aborted) throw new Cancelled();
      if (late) throw new TransportError("timeout", "No answer in time.");
      if (e instanceof TransportError) throw e;
      throw new TransportError("network", "No answer (no network, or this page was not allowed to ask).");
    };
    try {
      let res;
      try {
        res = await fetchImpl(url, { ...init, signal: ctrl.signal, credentials: init.credentials === "include" ? "include" : "omit" });
      } catch (e) {
        return fail(e);
      }
      const length = Number(res.headers.get("Content-Length"));
      if (Number.isFinite(length) && length > max) {
        ctrl.abort();
        throw new TransportError("too_big", "The answer is too large.");
      }
      let body;
      try {
        body = await res.text();
      } catch (e) {
        return fail(e);
      }
      if (body.length > max) throw new TransportError("too_big", "The answer is too large.");
      const now = opts.now ?? Date.now;
      return { status: res.status, retryAfterS: retryAfterS(res.headers.get("Retry-After"), now()), body };
    } finally {
      clearTimeout(timer);
      signal?.removeEventListener("abort", onStop);
    }
  }
  function parseJson(body) {
    try {
      return JSON.parse(body);
    } catch {
      return void 0;
    }
  }

  // packages/core/src/guard.ts
  function deepFreeze(v) {
    if (v && typeof v === "object") {
      for (const x of Object.values(v)) deepFreeze(x);
      Object.freeze(v);
    }
    return v;
  }
  var LIMITS = deepFreeze(JSON.parse(JSON.stringify(GUARD_LIMITS)));
  function limitsAt(a, now) {
    const f = LIMITS.first_fill;
    if (a.first_seen === null || now - a.first_seen < f.window_s) {
      return {
        pause_s: f.pause_s,
        per_run: f.per_run,
        per_hour: f.per_hour,
        per_day: f.per_day,
        first_fill: true,
        first_fill_until: a.first_seen === null ? null : a.first_seen + f.window_s
      };
    }
    return { pause_s: LIMITS.pause_s, per_run: LIMITS.per_run, per_hour: LIMITS.per_hour, per_day: LIMITS.per_day, first_fill: false, first_fill_until: null };
  }
  function isBad(status) {
    return status === 0 || status === 429 || status >= 500 && status <= 599;
  }
  function checkState(a, now, older = false) {
    const reasons = [];
    const untils = [];
    const L = limitsAt(a, now);
    const keep = older ? LIMITS.older_keeps : { per_hour: 0, per_day: 0 };
    const window2 = (name, most, length) => {
      const inside = a.starts.filter((s) => now - s < length);
      if (inside.length >= most) {
        reasons.push(name);
        untils.push(inside[inside.length - most] + length);
      }
    };
    if (a.in_flight) reasons.push("busy");
    if (a.blocked_until !== null && now < a.blocked_until) {
      reasons.push("backoff");
      untils.push(a.blocked_until);
    }
    if (a.run >= L.per_run) reasons.push("per_run");
    window2("per_hour", L.per_hour - keep.per_hour, LIMITS.hour_window_s);
    window2("per_day", L.per_day - keep.per_day, LIMITS.day_window_s);
    if (a.last_end !== null && now < a.last_end + L.pause_s.min) {
      reasons.push("pause");
      untils.push(a.last_end + L.pause_s.min);
    }
    if (!reasons.length) return { ok: true };
    return { ok: false, reasons: reasons.sort(), until: untils.length ? Math.max(...untils) : null };
  }
  function startState(a, now, older = false) {
    if (!checkState(a, now, older).ok) throw new Error("the guard refused this request");
    return {
      ...a,
      // The first look: the first fill runs from here, once.
      first_seen: a.first_seen ?? now,
      in_flight: true,
      run: a.run + 1,
      starts: [...a.starts.filter((s) => now - s < LIMITS.day_window_s), now]
    };
  }
  function finishState(a, now, status, retryAfterS2 = null) {
    const out = { ...a, in_flight: false, last_end: now };
    if (!isBad(status)) return { ...out, streak: 0 };
    const streak = a.streak + 1;
    const b = LIMITS.backoff;
    let wait2 = Math.min(b.max_s, b.first_s * b.factor ** (streak - 1));
    if (retryAfterS2 !== null && retryAfterS2 > wait2) wait2 = retryAfterS2;
    return { ...out, streak, blocked_until: now + wait2 };
  }
  function guardAccount(provider, subject) {
    return `g1_${base64url(sha256(utf8(`glmsync-guard-v1|${provider}|${subject ?? ""}`))).slice(0, 22)}`;
  }
  var IN_FLIGHT_STALE_MS = 12e4;
  var MAX_WAIT_MS = 1e4;
  var KIND = /^[a-z][a-z0-9_]{0,31}$/;
  var GUARD_STORE_KEY = "glmsync/guard/";
  var KEY2 = GUARD_STORE_KEY;
  var LOG_KEY = "glmsync/guard-log/";
  var ACCOUNTS_KEY = "glmsync/guard-accounts";
  var MAX_LOG = LIMITS.first_fill.per_day * 2 + LIMITS.per_day * LIMITS.log_days + 100;
  var LONG_AGO = 0;
  var isNum = (v) => typeof v === "number" && Number.isFinite(v);
  var numOrNull = (v) => v === null || isNum(v);
  function readStored(v) {
    if (!v || typeof v !== "object") return null;
    const s = v;
    if (s.v !== 1 && s.v !== 2 || !Array.isArray(s.starts) || !s.starts.every(isNum)) return null;
    if (!isNum(s.run) || !isNum(s.streak) || !numOrNull(s.in_flight_since) || !numOrNull(s.last_end) || !numOrNull(s.blocked_until)) {
      return null;
    }
    if (s.v === 1) return { ...s, v: 2, first_seen: LONG_AGO };
    if (!numOrNull(s.first_seen)) return null;
    return s;
  }
  var defaultSleep = (ms2, signal) => new Promise((done2, fail) => {
    if (signal?.aborted) return fail(new Cancelled());
    if (ms2 <= 0) return done2();
    const onAbort = () => {
      clearTimeout(timer);
      fail(new Cancelled());
    };
    const timer = setTimeout(() => {
      signal?.removeEventListener("abort", onAbort);
      done2();
    }, ms2);
    signal?.addEventListener("abort", onAbort, { once: true });
  });
  var Guard = class {
    storage;
    now;
    sleep;
    random;
    locks = /* @__PURE__ */ new Map();
    constructor(opts) {
      this.storage = opts.storage;
      this.now = opts.now ?? Date.now;
      this.sleep = opts.sleep ?? defaultSleep;
      this.random = opts.random ?? Math.random;
    }
    /** One request at a time per account, in this client; the stored in-flight mark covers others. */
    async locked(account, fn) {
      const before = this.locks.get(account) ?? Promise.resolve();
      let release;
      const mine = new Promise((done2) => release = done2);
      const chain = before.then(() => mine);
      this.locks.set(account, chain);
      await before;
      try {
        return await fn();
      } finally {
        release();
        if (this.locks.get(account) === chain) this.locks.delete(account);
      }
    }
    async load(account) {
      let raw;
      try {
        raw = await readJson(this.storage, KEY2 + account);
      } catch (e) {
        throw new GuardStorageError(`The guard's counts could not be read: ${e instanceof Error ? e.message : String(e)}`);
      }
      if (raw === null) return { v: 2, starts: [], run: 0, in_flight_since: null, last_end: null, streak: 0, blocked_until: null, first_seen: null };
      const stored = readStored(raw);
      if (stored) return stored;
      const now = this.now();
      return { v: 2, starts: [], run: 0, in_flight_since: null, last_end: null, streak: 0, blocked_until: now + LIMITS.day_window_s * 1e3, first_seen: LONG_AGO };
    }
    async save(account, s) {
      try {
        await this.storage.set(KEY2 + account, JSON.stringify(s));
      } catch (e) {
        throw new GuardStorageError(`The guard's counts could not be kept: ${e instanceof Error ? e.message : String(e)}`);
      }
    }
    toState(s, now) {
      return {
        starts: s.starts.map((t2) => t2 / 1e3),
        run: s.run,
        in_flight: s.in_flight_since !== null && now - s.in_flight_since < IN_FLIGHT_STALE_MS && now >= s.in_flight_since,
        last_end: s.last_end === null ? null : s.last_end / 1e3,
        streak: s.streak,
        blocked_until: s.blocked_until === null ? null : s.blocked_until / 1e3,
        first_seen: s.first_seen === null ? null : s.first_seen / 1e3
      };
    }
    fromState(a, inFlightSince) {
      const ms2 = (t2) => t2 * 1e3;
      return {
        v: 2,
        starts: a.starts.map(ms2),
        run: a.run,
        in_flight_since: inFlightSince,
        last_end: a.last_end === null ? null : ms2(a.last_end),
        streak: a.streak,
        blocked_until: a.blocked_until === null ? null : ms2(a.blocked_until),
        // -Infinity (kept without a first look) is stored as long past: JSON has no infinity.
        first_seen: a.first_seen === null ? null : Number.isFinite(a.first_seen) ? ms2(a.first_seen) : LONG_AGO
      };
    }
    /**
     * `checkState` of what is stored, and for `busy` its end: a request another run of the app left in flight (the system
     * ended it) is over at the latest when its mark goes stale. Without it the player read *held* and never until when.
     */
    verdict(s, now, older) {
      const c = checkState(this.toState(s, now), now / 1e3, older);
      if (c.ok || !c.reasons.includes("busy") || s.in_flight_since === null) return c;
      return { ...c, until: Math.max(c.until ?? 0, (s.in_flight_since + IN_FLIGHT_STALE_MS) / 1e3) };
    }
    async remember(account) {
      const known = await readJson(this.storage, ACCOUNTS_KEY).catch(() => null);
      const list2 = Array.isArray(known) ? known.filter((a) => typeof a === "string") : [];
      if (!list2.includes(account)) await this.storage.set(ACCOUNTS_KEY, JSON.stringify([...list2, account].slice(-50)));
    }
    async log(account, entry2) {
      const now = this.now();
      const old = await readJson(this.storage, LOG_KEY + account);
      const keep = (Array.isArray(old) ? old : []).filter(
        (e) => Array.isArray(e) && isNum(e[0]) && typeof e[1] === "string" && isNum(e[2]) && isNum(e[3]) && now - e[0] < LIMITS.log_days * 864e5
      );
      keep.push(entry2);
      await this.storage.set(LOG_KEY + account, JSON.stringify(keep.slice(-MAX_LOG)));
    }
    /** A new sync run: the per-run count starts again (the hourly and daily ones don't). */
    async beginRun(account) {
      await this.locked(account, async () => {
        const s = await this.load(account);
        await this.save(account, { ...s, run: 0 });
      });
    }
    /** Whether a request could go now, and if not, why and until when (ms). Asks nothing. */
    async check(account, older = false) {
      const now = this.now();
      const c = this.verdict(await this.load(account), now, older);
      return c.ok ? c : { ...c, until: c.until === null ? null : c.until * 1e3 };
    }
    /**
     * One request to the provider: the pause before it (a random 1–3 s × `pace`, in the first fill
     * 1–1.5 s; not before the first of a run; never under the guard's minimum), the check, the count - stored before anything is
     * sent - and, once it ended, its status and the log entry. A limit throws `GuardLimitError` and
     * sends nothing; nothing is queued to fire later.
     *
     * `send` answers with the provider's status; it throws only when there was no answer (status 0)
     * or the player stopped (`Cancelled`). `older`: a request for older data, which stops `older_keeps` short of the
     * hour's and the day's limit (limits version 3).
     */
    async request(account, kind, send, opts = {}) {
      const { signal } = opts;
      const older = opts.older === true;
      const pace = typeof opts.pace === "number" && Number.isFinite(opts.pace) ? Math.max(0.5, opts.pace) : 1;
      const label = KIND.test(kind) ? kind : "other";
      return this.locked(account, async () => {
        if (signal?.aborted) throw new Cancelled();
        let stored = await this.load(account);
        if (stored.run > 0) {
          const r = Math.min(Math.max(this.random(), 0), 0.999999);
          const t2 = this.now();
          const { min, max } = limitsAt(this.toState(stored, t2), t2 / 1e3).pause_s;
          await this.sleep((min + r * (max - min)) * pace * 1e3, signal);
          if (signal?.aborted) throw new Cancelled();
          stored = await this.load(account);
        }
        for (; ; ) {
          const now = this.now();
          const c = this.verdict(stored, now, older);
          if (c.ok) break;
          const until = c.until === null ? null : c.until * 1e3;
          if (c.reasons.every((r) => r === "pause") && until !== null && until - now <= MAX_WAIT_MS) {
            await this.sleep(until - now, signal);
            if (signal?.aborted) throw new Cancelled();
            stored = await this.load(account);
            continue;
          }
          throw new GuardLimitError(c.reasons, until);
        }
        const t0 = this.now();
        const started = startState(this.toState(stored, t0), t0 / 1e3, older);
        await this.save(account, this.fromState(started, t0));
        try {
          await this.remember(account);
        } catch {
        }
        let sent;
        try {
          sent = await send(signal);
        } catch (e) {
          const t12 = this.now();
          const stopped = e instanceof Cancelled;
          const done2 = stopped ? { ...started, in_flight: false, last_end: t12 / 1e3 } : finishState(started, t12 / 1e3, 0);
          await this.save(account, this.fromState(done2, null));
          await this.log(account, [t0, label, stopped ? -1 : 0, t12 - t0]).catch(() => void 0);
          throw e;
        }
        const t1 = this.now();
        const status = Number.isInteger(sent.status) ? sent.status : 0;
        const retry = typeof sent.retryAfterS === "number" && Number.isFinite(sent.retryAfterS) ? sent.retryAfterS : null;
        await this.save(account, this.fromState(finishState(started, t1 / 1e3, status, retry), null));
        try {
          await this.log(account, [t0, label, status, t1 - t0]);
        } catch (e) {
          throw new GuardStorageError(`The guard's log could not be kept: ${e instanceof Error ? e.message : String(e)}`);
        }
        return sent.value;
      });
    }
    /**
     * Whether the account's last request ended without an answer because the device held the client still (`STOOD_MS`): what
     * the pause after it is from, for the words alone. Read from the log; the pause holds either way. Never throws.
     */
    async stoodLast(account) {
      const raw = await readJson(this.storage, LOG_KEY + account).catch(() => null);
      const last2 = Array.isArray(raw) ? raw.at(-1) : null;
      return Array.isArray(last2) && last2[2] === 0 && isNum(last2[3]) && last2[3] >= STOOD_MS;
    }
    /** "Today 14 of 300" (in the first fill "of 1500"): the counts as a client shows them. */
    async counts(account) {
      const now = this.now();
      const s = await this.load(account);
      const L = limitsAt(this.toState(s, now), now / 1e3);
      return {
        run: s.run,
        hour: s.starts.filter((t2) => now - t2 < LIMITS.hour_window_s * 1e3).length,
        day: s.starts.filter((t2) => now - t2 < LIMITS.day_window_s * 1e3).length,
        limits: { per_run: L.per_run, per_hour: L.per_hour, per_day: L.per_day },
        first_fill_until: L.first_fill_until === null ? null : new Date(L.first_fill_until * 1e3).toISOString(),
        blocked_until: s.blocked_until !== null && s.blocked_until > now ? new Date(s.blocked_until).toISOString() : null
      };
    }
    /** The log of the last 14 days, for the player to export: times, kinds, statuses, durations. */
    async exportLog() {
      const now = this.now();
      const known = await readJson(this.storage, ACCOUNTS_KEY);
      const accounts = Array.isArray(known) ? known.filter((a) => typeof a === "string") : [];
      const out = [];
      for (const account of accounts) {
        const raw = await readJson(this.storage, LOG_KEY + account);
        const requests = (Array.isArray(raw) ? raw : []).filter((e) => Array.isArray(e) && isNum(e[0]) && typeof e[1] === "string" && isNum(e[2]) && isNum(e[3])).filter((e) => now - e[0] < LIMITS.log_days * 864e5).map(([t2, kind, status, ms2]) => ({ at: new Date(t2).toISOString(), kind: KIND.test(kind) ? kind : "other", status, ms: ms2 }));
        out.push({ account, requests });
      }
      return {
        format: "glmsync-guard-log/1",
        exported_at: new Date(now).toISOString(),
        limits: JSON.parse(JSON.stringify(LIMITS)),
        accounts: out
      };
    }
  };

  // packages/core/src/target.ts
  var TEST_SCENARIO_TIMEOUT_MS = 12e4;
  var NAME_LOOK_MS = 864e5;
  function nameDue(namedAt, now) {
    return typeof namedAt !== "number" || !Number.isFinite(namedAt) || namedAt > now || now - namedAt >= NAME_LOOK_MS;
  }
  function setEnv(q, env) {
    const value = env ? envParam(env) : "";
    if (value) q.set("env", value);
  }
  var CODES = /* @__PURE__ */ new Set([
    "bad_request",
    "code_invalid",
    "token_invalid",
    "other_account",
    "disconnected",
    "too_large",
    "invalid_batch",
    "rate_limited",
    "provider_unknown",
    "test_data",
    "test_unavailable",
    "not_test_account",
    "code_expired",
    "other_player",
    "account_inactive",
    "wrong_token",
    "calendar_full",
    "invalid_event",
    "too_old",
    "too_far_ahead",
    "no_result",
    "invalid_card"
  ]);
  function errorOf(x) {
    const body = parseJson(x.body);
    const said = body?.error?.code;
    const message = typeof body?.error?.message === "string" ? body.error.message.slice(0, 500) : `HTTP ${x.status}`;
    let code;
    if (typeof said === "string" && CODES.has(said)) code = said;
    else if (x.status === 401) code = "token_invalid";
    else if (x.status === 404) code = "code_invalid";
    else if (x.status === 410) code = "code_expired";
    else if (x.status === 413) code = "too_large";
    else if (x.status === 422) code = "invalid_batch";
    else if (x.status === 429) code = "rate_limited";
    else if (x.status >= 500) code = "unavailable";
    else code = "bad_request";
    if (x.status === 401) code = "token_invalid";
    if (x.status === 429) code = "rate_limited";
    if (x.status >= 500) code = "unavailable";
    return new TargetError(code, message, x.status, x.retryAfterS);
  }
  async function call(fetchImpl, url, init, opts) {
    try {
      return await exchange(fetchImpl, url, init, opts);
    } catch (e) {
      if (e instanceof TransportError) {
        throw new TargetError(e.kind === "too_big" ? "bad_answer" : "unreachable", `The target: ${e.message}`);
      }
      throw e;
    }
  }
  var trimBase = (base) => base.replace(/\/+$/, "");
  var CLIENT_VERSION = /^[0-9A-Za-z.+_-]{1,50}$/;
  async function pair2(opts) {
    const base = trimBase(opts.target);
    if (!validTarget(opts.target)) throw new TargetError("bad_request", "Not a target address this client talks to.");
    if (!/^[0-9A-Za-z-]{6,64}$/.test(opts.code)) throw new TargetError("code_invalid", "Not a pairing code.");
    if (!PROVIDER_ID.test(opts.provider)) throw new TargetError("bad_request", "Not a provider id.");
    if (!CLIENT_KINDS.includes(opts.client.kind)) throw new TargetError("bad_request", "Not a client kind.");
    const client2 = { kind: opts.client.kind, name: opts.client.name.slice(0, 100) || "Golf Stats Sync" };
    if (opts.client.version) client2.version = opts.client.version.slice(0, 50);
    const now = opts.now ?? Date.now;
    const x = await call(
      opts.fetch ?? defaultFetch(),
      `${base}/pair`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ code: opts.code, provider: opts.provider, client: client2 })
      },
      { signal: opts.signal, now }
    );
    if (x.status !== 200) throw errorOf(x);
    const pairing = readPairing(parseJson(x.body), base, opts.provider, now());
    if (!pairing) throw new TargetError("bad_answer", "The target answered the pairing with something else.");
    return pairing;
  }
  var HttpTarget = class {
    constructor(pairing, opts = {}) {
      this.pairing = pairing;
      if (!validTarget(pairing.base)) throw new TargetError("bad_request", "Not a target address this client talks to.");
      this.name = pairing.target.name;
      this.salt = pairing.account_salt;
      this.limits = pairing.limits;
      this.fetchImpl = opts.fetch ?? defaultFetch();
      this.now = opts.now ?? Date.now;
      this.signal = opts.signal;
    }
    pairing;
    name;
    salt;
    limits;
    takesEarlyParts = true;
    fetchImpl;
    now;
    signal;
    async send(method, path, body, more = {}) {
      const headers = { ...more.headers, Accept: "application/json", Authorization: `Bearer ${this.pairing.token}` };
      const init = { method, headers };
      if (body !== void 0) {
        headers["Content-Type"] = "application/json";
        init.body = JSON.stringify(body);
      }
      return call(this.fetchImpl, `${trimBase(this.pairing.base)}${path}`, init, {
        signal: this.signal,
        now: this.now,
        ...more.maxBytes !== void 0 ? { maxBytes: more.maxBytes } : {},
        ...more.timeoutMs !== void 0 ? { timeoutMs: more.timeoutMs } : {}
      });
    }
    async plan(provider, reason, client2, signin2, can, version, env, cause, stopped) {
      const q = new URLSearchParams({ provider, reason, client: client2 });
      if (cause && ASK_CAUSES.includes(cause)) q.set("cause", cause);
      if (signin2) q.set("signin", signin2);
      const words = CAN.filter((w) => can?.includes(w));
      if (words.length) q.set("can", words.join(","));
      if (version && CLIENT_VERSION.test(version)) q.set("version", version);
      const ended = reason === "backfill" && stopped ? readStopped([stopped]) : null;
      if (ended) q.set("stopped", ended);
      setEnv(q, env);
      const x = await this.send("GET", `/plan?${q.toString()}`);
      if (x.status !== 200) throw errorOf(x);
      const body = parseJson(x.body);
      if (!body || typeof body !== "object") throw new TargetError("bad_answer", "The target answered the plan with something else.");
      return readPlan(body);
    }
    async import(batch) {
      const x = await this.send("POST", "/import", batch);
      if (x.status !== 200) throw errorOf(x);
      const result = readImportResult(parseJson(x.body));
      if (!result) throw new TargetError("bad_answer", "The target answered the import with something else.");
      return result;
    }
    async known(provider, since) {
      const q = new URLSearchParams({ provider });
      if (since) q.set("since", since);
      const x = await this.send("GET", `/known?${q.toString()}`);
      if (x.status !== 200) throw errorOf(x);
      const body = parseJson(x.body);
      if (!body || !Array.isArray(body.external_ids)) throw new TargetError("bad_answer", "The target answered with something else.");
      return body.external_ids.map((v) => typeof v === "string" ? externalId(v) : null).filter((v) => !!v);
    }
    /**
     * GET /status; `signin` (1.5.0) tells the target where this client's sign-in stands, taking no lease, and `env`
     * (1.29.0) what the system allows the client - a client that asks no plan still tells it.
     */
    async status(signin2, env) {
      const q = new URLSearchParams();
      if (signin2) q.set("signin", signin2);
      setEnv(q, env);
      const x = await this.send("GET", q.size ? `/status?${q.toString()}` : "/status");
      if (x.status !== 200) throw errorOf(x);
      const status = readStatus(parseJson(x.body));
      if (!status) throw new TargetError("bad_answer", "The target answered the status with something else.");
      return status;
    }
    /**
     * PUT /wake (1.9.0, spec/wake.md): the push address this target may wake the client at when a plan is due.
     * True when the target keeps it; false when it offers no wake (404, 405, 501), so the client leaves it be for a
     * while. Throws what any other answer says (a revoked token, `disconnected`, the target having a moment).
     */
    async wake(registration) {
      const reg = readWake(registration);
      if (!reg) throw new TargetError("bad_request", "Not a wake address this client sends.");
      const x = await this.send("PUT", "/wake", reg);
      if (x.status === 204 || x.status === 200) return true;
      if (x.status === 404 || x.status === 405 || x.status === 501) return false;
      throw errorOf(x);
    }
    /** DELETE /wake (1.9.0): no more wakes for this client. Nothing to forget (or no wake offered) counts as done. */
    async unwake() {
      const x = await this.send("DELETE", "/wake");
      if ([200, 204, 401, 404, 405, 501].includes(x.status)) return;
      throw errorOf(x);
    }
    /**
     * GET /test-scenario (1.8.0, spec/test-mode.md): the scenario this target hands out for a test code, read strictly.
     * The code goes in its header, never in the address. Throws a `TargetError`: `bad_request` (not a code),
     * `code_invalid` (no scenario for this code and account), `test_unavailable` (the target offers none: any other
     * 404, or a 405/501 of a target that doesn't know the path), `not_test_account`, `code_expired` (410, or a
     * scenario whose `valid_until` has passed), `bad_answer` (no scenario, or larger than 64 MiB), and whatever any
     * other answer says (a revoked token, a wait).
     */
    async testScenario(code) {
      if (typeof code !== "string" || !TEST_CODE.test(code)) throw new TargetError("bad_request", "Not a test code.");
      const x = await this.send("GET", "/test-scenario", void 0, {
        headers: { [TEST_CODE_HEADER]: code },
        maxBytes: TEST_SCENARIO_MAX_BYTES,
        timeoutMs: TEST_SCENARIO_TIMEOUT_MS
      });
      if (x.status === 404 || x.status === 405 || x.status === 501) {
        const said = parseJson(x.body)?.error?.code;
        if (x.status === 404 && said === "code_invalid") throw new TargetError("code_invalid", "No scenario for this code.", 404);
        throw new TargetError("test_unavailable", "This target offers no test scenarios.", x.status);
      }
      if (x.status !== 200) throw errorOf(x);
      if (utf8Length(x.body) > TEST_SCENARIO_MAX_BYTES) throw new TargetError("bad_answer", "The scenario is too large.");
      const read = readTestScenario(parseJson(x.body), new Date(this.now()).toISOString());
      if (!read.ok) {
        if (read.error === "expired") throw new TargetError("code_expired", "The test is over.");
        throw new TargetError("bad_answer", `The target answered with no scenario (${read.error}).`);
      }
      return read.scenario;
    }
    /** DELETE /token: this client disconnects itself. A token already gone counts as revoked. */
    async revoke() {
      const x = await this.send("DELETE", "/token");
      if (x.status === 204 || x.status === 200 || x.status === 401) return;
      throw errorOf(x);
    }
  };

  // packages/core/src/provider.ts
  var HINT_TEXT = /^[\x20\x21\x23-\x5b\x5d-\x7e]{0,64}$/;
  function clientHintHeaders(h2) {
    if (!h2 || !Array.isArray(h2.brands) || !h2.brands.length || h2.brands.length > 8 || typeof h2.mobile !== "boolean" || typeof h2.platform !== "string" || !HINT_TEXT.test(h2.platform)) return null;
    const brands = [];
    for (const b of h2.brands) {
      if (!b || typeof b.brand !== "string" || !b.brand || !HINT_TEXT.test(b.brand) || typeof b.version !== "string" || !/^[0-9]{1,8}$/.test(b.version)) return null;
      brands.push(`"${b.brand}";v="${b.version}"`);
    }
    return { "sec-ch-ua": brands.join(", "), "sec-ch-ua-mobile": h2.mobile ? "?1" : "?0", "sec-ch-ua-platform": `"${h2.platform}"` };
  }
  function portalOrigin(url, portal) {
    let o;
    try {
      o = new URL(portal.origin);
    } catch {
      throw new Error("A portal is an https origin.");
    }
    if (o.protocol !== "https:" || o.origin !== portal.origin || !portal.hosts.length) throw new Error("A portal is an https origin with its API hosts.");
    let u;
    try {
      u = new URL(url);
    } catch {
      return null;
    }
    return u.protocol === "https:" && portal.hosts.some((h2) => h2.toLowerCase() === u.host) ? portal.origin : null;
  }
  var ONE_COOKIE = /^[!#$%&'*+.^_`|~0-9A-Za-z-]{1,128}=[!#$%&'()*+\-./0-9:<=>?@A-Z[\]^_`a-z{|}~]{1,4000}$/;
  var NEVER_SET = /* @__PURE__ */ new Set(["cookie", "origin", "referer", "sec-fetch-site", "sec-fetch-mode", "sec-fetch-dest", "sec-fetch-user", "sec-ch-ua", "sec-ch-ua-mobile", "sec-ch-ua-platform"]);
  function isOneCookie(cookie) {
    return typeof cookie === "string" && ONE_COOKIE.test(cookie);
  }
  function cookieFor(url, signIn) {
    let u;
    try {
      u = new URL(url);
    } catch {
      throw new Error("A sign-in cookie goes only to its own host.");
    }
    if (u.protocol !== "https:" || !signIn.host || u.host !== signIn.host.toLowerCase()) throw new Error("A sign-in cookie goes only to its own host.");
    if ("browser" in signIn) return { header: null, credentials: "include" };
    if (!isOneCookie(signIn.cookie)) throw new Error("A sign-in cookie is exactly one cookie.");
    return { header: signIn.cookie, credentials: void 0 };
  }
  var PORTAL_PAGE = /^\/(?!\/)[\x21\x22\x24-\x7e]{0,1000}$/;
  function portalHeaders(url, portal, init) {
    const origin = portalOrigin(url, portal);
    if (!origin) return null;
    const same = new URL(url).origin === origin;
    const out = {};
    if (!same || init.method.toUpperCase() !== "GET") out.Origin = origin;
    if (init.from !== void 0) {
      if (!PORTAL_PAGE.test(init.from)) throw new Error("A call is made from a page of the portal: a path.");
      if (same) out.Referer = `${origin}${init.from}`;
    }
    if (same && init.page) {
      Object.assign(out, { "Sec-Fetch-Site": "same-origin", "Sec-Fetch-Mode": "navigate", "Sec-Fetch-Dest": "document", "Sec-Fetch-User": "?1", "Upgrade-Insecure-Requests": "1" });
    } else if (portal.secFetch) {
      Object.assign(out, { "Sec-Fetch-Site": portal.secFetch.site, "Sec-Fetch-Mode": portal.secFetch.mode, "Sec-Fetch-Dest": portal.secFetch.dest });
    }
    return out;
  }
  var MAX_USER_AGENT = 512;
  function cleanUserAgent(v) {
    if (typeof v !== "string") return null;
    const t2 = v.trim();
    return t2.length >= 1 && t2.length <= MAX_USER_AGENT && /^[\x20-\x7E]+$/.test(t2) ? t2 : null;
  }
  function withUserAgent(headers, ua) {
    if (!ua) return headers;
    const out = {};
    for (const [k, v] of Object.entries(headers)) if (k.toLowerCase() !== "user-agent") out[k] = v;
    out["User-Agent"] = ua;
    return out;
  }
  function httpThrough(guarded, fetchOf, now, ua = null, portal = null, hints = null) {
    return async (kind, url, init) => {
      const f = fetchOf();
      for (const k of Object.keys(init.headers)) if (NEVER_SET.has(k.toLowerCase())) throw new Error(`A provider module never sets ${k} itself.`);
      const cookie = init.signIn ? cookieFor(url, init.signIn) : null;
      const asPortal = portal ? portalHeaders(url, portal, init) : null;
      const headers = { ...withUserAgent(init.headers, ua) };
      if (cookie?.header) headers.Cookie = cookie.header;
      if (asPortal) Object.assign(headers, asPortal, hints ?? {});
      const sent = {
        method: init.method,
        headers,
        ...init.body !== void 0 ? { body: init.body } : {},
        ...cookie?.credentials ? { credentials: cookie.credentials } : {}
      };
      return guarded(kind, async (signal) => {
        try {
          const x = await exchange(f, url, sent, { signal, now });
          return { status: x.status, retryAfterS: x.retryAfterS, value: { status: x.status, body: x.body, retryAfterS: x.retryAfterS } };
        } catch (e) {
          if (e instanceof Cancelled) throw e;
          if (e instanceof TransportError) {
            if (e.kind === "network") throw new ProviderBlockedError("The provider could not be reached (no network, or this page may not ask it).");
            throw new ProviderUnavailableError(e.kind === "timeout" ? "The provider did not answer in time." : "The provider sent too much.");
          }
          throw e;
        }
      });
    };
  }
  function providerContext(opts) {
    const now = opts.now ?? Date.now;
    let fetchImpl = opts.fetch;
    const older = opts.older ?? opts.reason === "backfill";
    const { tally } = opts;
    const counted = (kind, send) => async (signal) => {
      const began = now();
      try {
        const sent = await send(signal);
        tally?.sent(kind, sent.status, now() - began);
        return sent;
      } catch (e) {
        if (!(e instanceof Cancelled)) tally?.sent(kind, 0, now() - began);
        throw e;
      }
    };
    const guarded = async (kind, send) => {
      try {
        return await opts.guard.request(opts.account, kind, tally ? counted(kind, send) : send, {
          ...opts.pace !== void 0 ? { pace: opts.pace } : {},
          ...opts.signal ? { signal: opts.signal } : {},
          ...older ? { older: true } : {}
        });
      } catch (e) {
        tally?.refused(e);
        throw e;
      }
    };
    return {
      older: () => providerContext({ ...opts, older: true }),
      ...opts.signal ? { signal: opts.signal } : {},
      reason: opts.reason ?? "manual",
      now,
      ...opts.got ? { got: opts.got } : {},
      guarded,
      http: httpThrough(guarded, () => fetchImpl ??= defaultFetch(), now, cleanUserAgent(opts.userAgent), opts.webPortal ?? null, clientHintHeaders(opts.clientHints))
    };
  }
  function withFetch(ctx, fetchImpl) {
    const older = ctx.older;
    return { ...ctx, http: httpThrough(ctx.guarded, () => fetchImpl, ctx.now), ...older ? { older: () => withFetch(older(), fetchImpl) } : {} };
  }

  // packages/core/src/requests.ts
  var KIND2 = /^[a-z][a-z0-9_]{0,31}$/;
  var MOST = 20;
  var RequestTally = class {
    total = 0;
    kinds = /* @__PURE__ */ new Map();
    statuses = /* @__PURE__ */ new Map();
    held = /* @__PURE__ */ new Set();
    still = false;
    /** A request went out and ended with `status` (0: no answer) after `ms`. */
    sent(kind, status, ms2 = 0) {
      this.total += 1;
      if (status === 0 && ms2 >= STOOD_MS) this.still = true;
      add(this.kinds, KIND2.test(kind) ? kind : "other", "other");
      add(this.statuses, Number.isInteger(status) && status >= 100 && status <= 599 ? String(status) : "none", "none");
    }
    /** What kept a request from going out, when it was the guard; the pause beside another reason is none. */
    refused(e) {
      if (e instanceof GuardLimitError) {
        for (const r of e.reasons) if (r !== "pause" || e.reasons.length === 1) this.held.add(r);
        else if (e instanceof GuardStorageError) this.held.add("storage");
      }
    }
    /** The guard held for its pause after a bad answer and nothing else; whose that was, its log says (`Guard.stoodLast`). */
    get paused() {
      return this.held.size === 1 && this.held.has("backoff");
    }
    /** The device held the client still (spec 1.67.0): in a request of this fetch, or in the one the guard's pause is from. */
    get stood() {
      return this.still;
    }
    markStood() {
      this.still = true;
    }
    said(counts) {
      return {
        total: this.total,
        ...this.kinds.size ? { kinds: Object.fromEntries(this.kinds) } : {},
        ...this.statuses.size ? { statuses: Object.fromEntries(this.statuses) } : {},
        ...this.held.size ? { held: [...this.held].sort() } : {},
        ...this.still ? { stood: true } : {},
        ...counts ? { hour: counts.hour, day: counts.day } : {}
      };
    }
  };
  function add(to, key, rest2) {
    const k = to.has(key) || to.size < MOST - 1 ? key : rest2;
    to.set(k, (to.get(k) ?? 0) + 1);
  }

  // packages/core/src/sync.ts
  var MAX_TARGET_WAIT_S = 30;
  var PART_SESSIONS = 2;
  var PART_MS = 5e3;
  var HISTORY_PART_SESSIONS = 10;
  var HISTORY_PART_MS = 2e4;
  var OF_PROVIDER = /* @__PURE__ */ new Set(["provider_unavailable", "provider_blocked"]);
  var PASSING = /* @__PURE__ */ new Set(["unavailable", "unreachable", "rate_limited", "too_large", "bad_answer"]);
  async function sync(opts) {
    const now = opts.now ?? Date.now;
    const { target, provider, reason } = opts;
    let planId;
    try {
      const plan = await target.plan(provider.id, reason, opts.client, opts.signin, provider.can, opts.generator?.version, opts.env, opts.cause, opts.stopped);
      if (plan.disconnected) return { status: "disconnected" };
      if (!ledMayAsk(plan.asks, reason, opts.cause)) return { status: "not_due", plan };
      if (plan.busy) return { status: "busy", plan };
      if (!plan.due) return { status: "not_due", plan };
      planId = plan.plan_id;
      const subject = provider.subject(opts.credential);
      const ref = accountRefOf(target.salt, provider.id, subject ?? "?");
      if (plan.account_ref && plan.account_ref !== ref) return { status: "other_account" };
      const head = () => ({
        format: FORMAT,
        provider: provider.id,
        account_ref: ref,
        generated_at: new Date(now()).toISOString(),
        ...opts.generator ? { generator: opts.generator } : {},
        ...provider.test ? { test: true } : {}
      });
      const parted = reason === "connect" || reason === "backfill";
      const early = parted && target.takesEarlyParts === true ? new Early(opts, head, now, reason === "backfill" ? { sessions: HISTORY_PART_SESSIONS, ms: HISTORY_PART_MS, oldest: true } : { sessions: PART_SESSIONS, ms: PART_MS }) : null;
      const account = guardAccount(provider.id, subject);
      const tally = new RequestTally();
      let fetched;
      try {
        await opts.guard.beginRun(account);
        const ctx = providerContext({
          guard: opts.guard,
          account,
          pace: plan.pace,
          reason,
          ...opts.fetch ? { fetch: opts.fetch } : {},
          ...early ? { signal: early.signal } : opts.signal ? { signal: opts.signal } : {},
          ...early ? { got: early.got } : {},
          ...opts.userAgent ? { userAgent: opts.userAgent } : {},
          ...opts.portalOrigin && provider.webPortal ? { webPortal: provider.webPortal } : {},
          ...opts.portalOrigin && opts.clientHints ? { clientHints: opts.clientHints } : {},
          tally,
          now
        });
        fetched = await provider.fetch(plan, opts.credential, ctx);
      } catch (e) {
        if (e instanceof Cancelled) {
          if (early) throw await early.settle() ?? e;
          throw e;
        }
        tally.refused(e);
        fetched = { sessions: [], rounds: [], failed: [], notice: noticeFor(e, now()) };
      }
      if (early) {
        const stop = await early.settle();
        if (stop) throw stop;
        if (opts.signal?.aborted) throw new Cancelled();
      }
      const failed = [...fetched.failed, ...early?.failed ?? []];
      const batch = {
        ...head(),
        sync: { ...plan.plan_id ? { plan_id: plan.plan_id } : {}, reason },
        sessions: early ? fetched.sessions.filter((s) => !early.taken.has(s.external_id)) : fetched.sessions,
        rounds: fetched.rounds
      };
      if (failed.length) batch.failed = failed;
      const counts = await opts.guard.counts(account).catch(() => null);
      if (!tally.stood && tally.paused && await opts.guard.stoodLast(account)) tally.markStood();
      const paused = counts?.blocked_until ?? null;
      if (tally.stood && fetched.notice && (OF_PROVIDER.has(fetched.notice.code) || fetched.notice.code === "guard_limit" && tally.paused)) fetched.notice = stoodNotice(paused ?? fetched.notice.until ?? null);
      batch.progress = { ...fetched.progress, requests: tally.said(counts) };
      if (fetched.pupils) batch.pupils = fetched.pupils;
      if (fetched.notice) batch.notice = fetched.notice;
      const { batch: valid, dropped } = clean(batch);
      const { parts, left_out } = split(valid, target.limits);
      let result = early?.result ?? emptyResult();
      for (const part of parts) result = addResults(result, await importPart(opts, part, 0));
      const out = {
        status: "synced",
        result,
        more: valid.progress?.more_available === true,
        parts: (early?.parts ?? 0) + parts.length,
        dropped: (early?.dropped ?? 0) + dropped + left_out
      };
      if (valid.notice) out.notice = valid.notice;
      if (tally.stood && paused) out.stood = paused;
      const left = valid.progress?.sessions_left;
      if (reason === "backfill" && typeof left === "number" && Number.isFinite(left) && left >= 0) out.left = left;
      if (typeof plan.history?.older === "boolean") out.older = plan.history.older;
      if (plan.asks) out.asks = plan.asks;
      return out;
    } catch (e) {
      if (e instanceof Cancelled) return { status: "cancelled", ...planId ? { plan_id: planId } : {} };
      if (e instanceof TargetError && e.code === "other_account") return { status: "other_account" };
      if (e instanceof TargetError && e.code === "disconnected") return { status: "disconnected" };
      if (e instanceof GlmsError) return { status: "failed", error: e };
      return { status: "failed", error: new GlmsError(e instanceof Error ? e.message : String(e)) };
    }
  }
  var Early = class {
    constructor(opts, head, now, every) {
      this.opts = opts;
      this.head = head;
      this.now = now;
      this.every = every;
      this.last = now();
      const outer = opts.signal;
      const onAbort = () => this.abort.abort();
      if (outer?.aborted) this.abort.abort();
      outer?.addEventListener("abort", onAbort, { once: true });
      this.unlink = () => outer?.removeEventListener("abort", onAbort);
    }
    opts;
    head;
    now;
    every;
    taken = /* @__PURE__ */ new Set();
    failed = [];
    result = emptyResult();
    parts = 0;
    dropped = 0;
    abort = new AbortController();
    buffer = [];
    /** How far back the fetch has got with what is in the buffer (a history chunk's, spec 1.43.0). */
    oldest = null;
    chain = Promise.resolve();
    last;
    off = false;
    stop = null;
    unlink;
    get signal() {
      return this.abort.signal;
    }
    /** `ProviderContext.got`: never throws, never waits. */
    got = (items) => {
      if (this.off || this.stop) return;
      const sessions = Array.isArray(items?.sessions) ? items.sessions : [];
      for (const s of sessions) if (s && typeof s.external_id === "string" && !this.taken.has(s.external_id)) this.buffer.push(s);
      const seen = this.every.oldest ? when2(items?.oldest_seen) : null;
      if (seen && (this.oldest === null || ms(seen) < ms(this.oldest))) this.oldest = seen;
      if (!this.buffer.length) return;
      if (this.buffer.length < this.every.sessions && this.now() - this.last < this.every.ms) return;
      const part = this.buffer;
      const oldest = this.oldest;
      this.buffer = [];
      this.last = this.now();
      for (const s of part) this.taken.add(s.external_id);
      this.chain = this.chain.then(() => this.send(part, oldest));
    };
    /** Waits for the parts under way; the error that refused one for good, if any. Never throws. */
    async settle() {
      await this.chain;
      this.unlink();
      return this.stop;
    }
    async send(sessions, oldest) {
      if (this.off || this.stop) return this.giveBack(sessions);
      const sent = /* @__PURE__ */ new Set();
      try {
        const progress = oldest ? { progress: { oldest_seen: oldest } } : {};
        const { batch, dropped } = clean({ ...this.head(), sessions, rounds: [], ...progress });
        const { parts, left_out } = split(batch, this.opts.target.limits);
        const failed = parts.flatMap((p) => p.failed ?? []);
        for (const { failed: _, ...part } of parts) {
          if (!part.sessions.length) continue;
          this.result = addResults(this.result, await importPart(this.opts, part, 0));
          for (const s of part.sessions) sent.add(s.external_id);
          this.parts += 1;
        }
        this.failed.push(...failed);
        this.dropped += dropped + left_out;
      } catch (e) {
        this.giveBack(sessions.filter((s) => !sent.has(s.external_id)));
        if (e instanceof TargetError && PASSING.has(e.code)) {
          this.off = true;
          return;
        }
        this.stop = e instanceof Cancelled ? null : e;
        this.abort.abort();
      }
    }
    /** Sessions a part didn't hand over: the last part carries them (they are in the provider's `Fetched`). */
    giveBack(sessions) {
      for (const s of sessions) this.taken.delete(s.external_id);
    }
  };
  async function importPart(opts, part, depth) {
    try {
      return await opts.target.import(part);
    } catch (e) {
      if (!(e instanceof TargetError)) throw e;
      if (e.code === "too_large" && depth < 4 && part.sessions.length + part.rounds.length > 1) {
        const half = (xs) => Math.ceil(xs.length / 2);
        const { sessions, rounds, failed, progress, notice, sync: s, pupils, ...head } = part;
        const first2 = { ...head, sessions: sessions.slice(0, half(sessions)), rounds: rounds.slice(0, half(rounds)) };
        const second = { ...head, sessions: sessions.slice(half(sessions)), rounds: rounds.slice(half(rounds)) };
        Object.assign(second, failed ? { failed } : {}, progress ? { progress } : {}, pupils ? { pupils } : {}, notice ? { notice } : {}, s ? { sync: s } : {});
        return addResults(await importPart(opts, first2, depth + 1), await importPart(opts, second, depth + 1));
      }
      if (e.code === "rate_limited" && depth === 0 && e.retryAfterS !== null && e.retryAfterS <= MAX_TARGET_WAIT_S) {
        await (opts.sleep ?? defaultSleep)(e.retryAfterS * 1e3, opts.signal);
        return importPart(opts, part, depth + 1);
      }
      throw e;
    }
  }

  // packages/provider-trackman/src/account.ts
  var B642 = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
  function decodeBase64(s) {
    const clean2 = s.replace(/-/g, "+").replace(/_/g, "/").replace(/=+$/, "");
    if (!/^[A-Za-z0-9+/]*$/.test(clean2) || clean2.length % 4 === 1) return null;
    const bytes2 = [];
    let buf = 0;
    let bits = 0;
    for (const c of clean2) {
      buf = buf << 6 | B642.indexOf(c);
      bits += 6;
      if (bits >= 8) {
        bits -= 8;
        bytes2.push(buf >> bits & 255);
      }
    }
    return decodeUtf8(bytes2);
  }
  function decodeUtf8(b) {
    let out = "";
    for (let i = 0; i < b.length; ) {
      const c = b[i];
      let n = 0;
      let cp = 0;
      if (c < 128) [n, cp] = [0, c];
      else if (c >= 194 && c < 224) [n, cp] = [1, c & 31];
      else if (c >= 224 && c < 240) [n, cp] = [2, c & 15];
      else if (c >= 240 && c < 245) [n, cp] = [3, c & 7];
      else return null;
      for (let k = 1; k <= n; k++) {
        const d = b[i + k];
        if (d === void 0 || (d & 192) !== 128) return null;
        cp = cp << 6 | d & 63;
      }
      if (n === 2 && cp < 2048 || n === 3 && (cp < 65536 || cp > 1114111) || cp >= 55296 && cp <= 57343) return null;
      out += String.fromCodePoint(cp);
      i += n + 1;
    }
    return out;
  }
  function claims(token) {
    if (typeof token !== "string") return null;
    const part = token.split(".")[1];
    if (!part || part.length > 16384) return null;
    const json = decodeBase64(part);
    if (json === null) return null;
    try {
      const c = JSON.parse(json);
      return c && typeof c === "object" && !Array.isArray(c) ? c : null;
    } catch {
      return null;
    }
  }
  function subjectOf(token) {
    const sub = claims(token)?.sub;
    return typeof sub === "string" && sub.trim() ? sub : null;
  }

  // packages/provider-trackman/src/client.ts
  var GRAPHQL_URL = "https://api.trackmangolf.com/graphql";
  var TrackmanAnswerError = class extends ProviderError {
    constructor(message, executed, messages = []) {
      super(message);
      this.executed = executed;
      this.messages = messages;
    }
    executed;
    messages;
    name = "TrackmanAnswerError";
  };
  async function query(ctx, kind, token, gql, variables = {}, { partialOk = true } = {}) {
    if (!token) throw new ProviderAuthError("No Trackman sign-in on this device.");
    const answer = await ctx.http(kind, GRAPHQL_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json", Authorization: `Bearer ${token}` },
      body: JSON.stringify({ query: gql, variables })
    });
    if (answer.status === 401) throw new ProviderAuthError("Trackman rejected the sign-in (expired or invalid).");
    if (answer.status < 200 || answer.status > 299) throw new ProviderUnavailableError(`Trackman HTTP ${answer.status}`, answer.retryAfterS);
    let body;
    try {
      body = JSON.parse(answer.body);
    } catch {
      throw new ProviderUnavailableError("Trackman sent an unexpected answer.");
    }
    if (!body || typeof body !== "object") throw new ProviderUnavailableError("Trackman sent an unexpected answer.");
    const executed = !!body.data && typeof body.data === "object";
    const data = executed ? body.data : {};
    const errors = Array.isArray(body.errors) ? body.errors : [];
    if (errors.length) {
      const messages = errors.slice(0, 50).map((e) => (e && typeof e === "object" && typeof e.message === "string" ? e.message : "?").slice(0, 300));
      const said = messages.join("; ").slice(0, 300);
      if (!partialOk || !Object.values(data).some((v) => v !== null && v !== void 0)) throw new TrackmanAnswerError(`Trackman: ${said}`, executed, messages);
    }
    return data;
  }

  // packages/provider-trackman/src/mapping.ts
  var obj2 = (v) => v && typeof v === "object" && !Array.isArray(v) ? v : null;
  var list = (v) => Array.isArray(v) ? v : [];
  var GAME_KINDS = /* @__PURE__ */ new Set(["COURSE_PLAY", "ON_COURSE", "VIRTUAL_GOLF_PLAY"]);
  var SESSION_KINDS = {
    RANGE_PRACTICE: "range",
    RANGE_FIND_MY_DISTANCE: "find_my_distance",
    FIND_MY_DISTANCE: "find_my_distance",
    SIMULATOR: "simulator",
    SHOT_ANALYSIS: "shot_analysis",
    MAP_MY_BAG: "map_my_bag",
    VIRTUAL_RANGE: "virtual_range",
    COMBINE: "combine",
    TRACKMAN_COMBINE: "combine",
    COURSE_PRACTICE: "course_practice"
  };
  function clubOf(raw) {
    const code = camelClub(raw);
    return [code === UNKNOWN_CLUB ? null : code.slice(0, 40), text(raw, 100)];
  }
  function measured(m) {
    const spin = m.spinRate !== null && m.spinRate !== void 0 ? m.spinRate : m.ballSpin;
    const ball = {};
    put(ball, "speed_mps", num2(m.ballSpeed));
    put(ball, "launch_angle_deg", num2(m.launchAngle));
    put(ball, "launch_direction_deg", num2(m.launchDirection));
    put(ball, "spin_rpm", num2(spin));
    put(ball, "spin_axis_deg", num2(m.spinAxis));
    const head = {};
    put(head, "speed_mps", num2(m.clubSpeed));
    put(head, "attack_angle_deg", num2(m.attackAngle));
    put(head, "path_deg", num2(m.clubPath));
    put(head, "face_angle_deg", num2(m.faceAngle));
    put(head, "dynamic_loft_deg", num2(m.dynamicLoft));
    put(head, "smash_factor", num2(m.smashFactor));
    put(head, "low_point_distance_m", num2(m.lowPointDistance));
    put(head, "low_point_height_m", num2(m.lowPointHeight));
    put(head, "low_point_side_m", num2(m.lowPointSide));
    put(head, "impact_offset_m", num2(m.impactOffset));
    put(head, "impact_height_m", num2(m.impactHeight));
    const flight = {};
    put(flight, "side_m", num2(m.carrySide));
    put(flight, "total_side_m", num2(m.totalSide));
    put(flight, "curve_m", num2(m.curve));
    return [ball, head, flight];
  }
  function stroke(st) {
    const s = obj2(st);
    const m = obj2(s?.measurement);
    if (!s || !m) return null;
    if ((m.carry === null || m.carry === void 0) && (m.ballSpeed === null || m.ballSpeed === void 0)) return null;
    const [club, clubRaw] = clubOf(s.club);
    const shot = {};
    put(shot, "played_at", when2(s.time));
    put(shot, "club", club);
    put(shot, "club_raw", clubRaw);
    const [ball, head, rest2] = measured(m);
    put(shot, "ball", ball);
    put(shot, "club_delivery", head);
    const flight = {};
    put(flight, "carry_m", num2(m.carry));
    put(flight, "total_m", num2(m.total));
    put(shot, "flight", { ...flight, ...rest2 });
    const target = {};
    put(target, "distance_m", num2(m.targetDistance));
    put(shot, "target", target);
    return shot;
  }
  function session(activity, node) {
    const a = obj2(activity);
    if (!a) return null;
    const ext = externalId(a.id);
    if (ext === null) return null;
    const rawKind = text(a.kind, 100);
    if (rawKind !== null && GAME_KINDS.has(rawKind)) return null;
    const out = { external_id: ext };
    put(out, "started_at", when2(a.time));
    out.kind = (rawKind !== null && Object.prototype.hasOwnProperty.call(SESSION_KINDS, rawKind) ? SESSION_KINDS[rawKind] : void 0) ?? "other";
    put(out, "kind_raw", rawKind);
    const loc = obj2(a.location);
    const name = loc ? text(loc.name, 200) : null;
    put(out, "location", name ? { name } : null);
    out.device = { maker: "trackman" };
    const strokes = obj2(node)?.strokes;
    out.shots = list(strokes).map(stroke).filter((x) => x !== null);
    return out;
  }
  function scorecard(sc) {
    const c = obj2(sc);
    if (!c) return null;
    const ext = externalId(c.id);
    if (ext === null) return null;
    const stat = obj2(c.stat) ?? {};
    const course = obj2(c.course) ?? {};
    const out = { external_id: ext, kind: "simulator" };
    put(out, "played_at", when2(c.startedAt) ?? when2(c.createdAt));
    const courseName = text(course.displayName, 200);
    put(out, "course", courseName ? { name: courseName } : null);
    const tee = text(c.teeName, 100);
    put(out, "tee", tee ? { name: tee } : null);
    let listed = 0;
    const holes = [];
    for (const h0 of list(c.holes)) {
      const h2 = obj2(h0);
      if (!h2) continue;
      const no = integer(h2.holeNumber);
      if (no === null || no < 1 || no > 36) continue;
      listed++;
      const score = integer(h2.grossScore);
      if (score === null || score < 1) continue;
      const hole = { number: no };
      put(hole, "par", integer(h2.par));
      put(hole, "score", score);
      put(hole, "putts", integer(h2.putts));
      put(hole, "gir", typeof h2.greenInRegulation === "boolean" ? h2.greenInRegulation : null);
      holes.push(hole);
    }
    const played = playedTotals(holes, listed, {
      holes_played: integer(c.numberOfHolesPlayed),
      par: integer(c.par),
      gross_score: integer(c.grossScore),
      to_par: integer(c.toPar)
    });
    if (!played) return null;
    for (const [k, v] of Object.entries(played)) put(out, k, v);
    const stats = {};
    put(stats, "putts", integer(stat.numberOfPutts));
    put(stats, "greens_in_regulation", integer(stat.greenInRegulation));
    put(stats, "fairways_hit", integer(stat.fairwayHitFairway));
    put(stats, "fairways_left", integer(stat.fairwayHitLeft));
    put(stats, "fairways_right", integer(stat.fairwayHitRight));
    put(stats, "drive_average_m", num2(stat.driveAverage));
    put(out, "stats", stats);
    put(out, "holes", holes.length ? holes : null);
    return out;
  }
  function playedTotals(holes, listed, given) {
    if (!holes.length) return listed || given.gross_score === 0 ? null : given;
    const whole = holes.length === listed;
    const pars = holes.map((h2) => h2.par);
    const known = pars.every((p) => typeof p === "number" && p >= 1);
    const par = known ? pars.reduce((a, b) => a + b, 0) : whole ? given.par : null;
    const gross = holes.reduce((a, h2) => a + h2.score, 0);
    const toPar = par !== null ? gross - par : whole ? given.to_par : null;
    return { holes_played: holes.length, par, gross_score: gross, to_par: toPar };
  }
  var NOT_PENALTY = /putt|gimme|concede|pickup/i;
  var z = (x) => x === 0 ? 0 : x;
  var cm = (x) => z(Math.round(x * 100) / 100);
  function metres(v, most = 1e3) {
    const x = num2(v);
    return x !== null && x >= 0 && x <= most ? cm(x) : null;
  }
  var holed = (...words) => words.some((w) => !!w && (w.toLowerCase().includes("hole") || w.toLowerCase().includes("cup")));
  function xz(p) {
    const o = obj2(p);
    if (!o) return null;
    const x = num2(o.x);
    const zz = num2(o.z);
    if (x === null || zz === null || Math.abs(x) > 1e6 || Math.abs(zz) > 1e6) return null;
    return [x, zz];
  }
  function from(a, b) {
    return a && b ? metres(Math.hypot(a[0] - b[0], a[1] - b[1])) : null;
  }
  function rest(launch, final, pin) {
    if (!launch || !final || !pin) return [null, null];
    const fx = pin[0] - launch[0];
    const fz = pin[1] - launch[1];
    const d = Math.hypot(fx, fz);
    if (d < 0.5) return [null, null];
    const ux = fx / d;
    const uz = fz / d;
    const rx = final[0] - pin[0];
    const rz = final[1] - pin[1];
    const side = rx * uz - rz * ux;
    const long = rx * ux + rz * uz;
    return Math.abs(side) <= 1e3 && Math.abs(long) <= 1e3 ? [cm(side), cm(long)] : [null, null];
  }
  function roundShots(holes) {
    const rows = [];
    for (const h0 of list(holes)) {
      const h2 = obj2(h0);
      if (!h2) continue;
      const no = integer(h2.holeNumber);
      if (no === null || no < 1 || no > 36) continue;
      const pin = xz(h2.pinPosition);
      const shots = /* @__PURE__ */ new Map();
      for (const s0 of list(h2.shots)) {
        const s = obj2(s0);
        const n = s ? integer(s.shotNumber) : null;
        if (s && n !== null && n >= 1 && n <= 30 && !shots.has(n)) shots.set(n, s);
      }
      let before = null;
      for (const n of [...shots.keys()].sort((a, b) => a - b)) {
        const s = shots.get(n);
        const m = obj2(s.measurement) ?? {};
        const result = text(s.shotResult, 40);
        const final = text(s.finalLie, 40);
        let end = from(xz(s.finalPosition), pin);
        if (end === null) end = metres(m.distanceFromPinTotal);
        if (end === null && holed(result, final)) end = 0;
        const target = metres(m.targetDistance);
        const drop = obj2(s.dropPosition);
        const dropped = !!drop && Object.values(drop).some((v) => v !== null && v !== void 0);
        const added = Math.max(0, Math.min(5, integer(s.shotsToAdd) || 0));
        const penalty = result && NOT_PENALTY.test(result) ? 0 : added;
        const [club, clubRaw] = clubOf(s.club);
        const launch = xz(s.launchPosition);
        const rested = xz(s.finalPosition);
        let start = from(launch, pin);
        if (start === null) start = before === null || dropped && !penalty ? target : before;
        const [side, long] = rest(launch, rested, pin);
        const row = { hole: no, number: n };
        put(row, "club", club ? club.slice(0, 20) : null);
        put(row, "club_raw", clubRaw);
        put(row, "lie_before", text(s.launchLie, 40));
        put(row, "lie_after", final);
        put(row, "result", result);
        row.penalty_strokes = penalty;
        put(row, "to_pin_before_m", start);
        put(row, "to_pin_after_m", end);
        put(row, "rest_side_m", side);
        put(row, "rest_long_m", long);
        put(row, "target_m", target);
        put(row, "carry_m", metres(m.carry, 500));
        put(row, "total_m", metres(m.total, 600));
        const [ball, head, flight] = measured(m);
        put(row, "ball", ball);
        put(row, "club_delivery", head);
        put(row, "flight", flight);
        rows.push(row);
        before = penalty || dropped ? null : end;
      }
    }
    return rows;
  }
  function toOlmd(fetched) {
    const f = obj2(fetched) ?? {};
    const sessions = list(f.sessions).map((x) => {
      const o = obj2(x);
      return o ? session(o.activity, o.node) : null;
    }).filter((s) => s !== null);
    const rounds = [];
    const byId = /* @__PURE__ */ new Map();
    for (const sc of list(f.scorecards)) {
      const r = scorecard(sc);
      if (r && !byId.has(r.external_id)) {
        byId.set(r.external_id, r);
        rounds.push(r);
      }
    }
    const roundOf = (ext) => {
      let r = byId.get(ext);
      if (!r) {
        r = { external_id: ext };
        byId.set(ext, r);
        rounds.push(r);
      }
      return r;
    };
    for (const e of list(f.round_shots)) {
      const entry2 = obj2(e);
      const ext = entry2 ? externalId(entry2.id) : null;
      if (!entry2 || ext === null) continue;
      const r = roundOf(ext);
      if (!("shots" in r)) {
        r.shots = roundShots(entry2.holes);
        if (entry2.measured === true) r.shots_measured = true;
        const told2 = refusal(entry2);
        if (told2) r.extra = { ...r.extra ?? {}, ...told2 };
      }
    }
    for (const x of list(f.shots_none)) {
      const ext = externalId(x);
      if (ext === null) continue;
      const r = roundOf(ext);
      if (!("shots" in r)) r.shots = [];
    }
    return { sessions, rounds };
  }
  function refusal(entry2) {
    const fields = list(entry2.refused).filter((f) => typeof f === "string" && /^[A-Za-z]{1,40}$/.test(f));
    const said = typeof entry2.said === "string" && entry2.said.trim() ? entry2.said.trim().slice(0, 300) : null;
    const out = {};
    if (fields.length) out.round_shot_fields_refused = [...new Set(fields)];
    if (said) out.round_shots_refused = said;
    return Object.keys(out).length ? out : null;
  }

  // packages/provider-trackman/src/queries.ts
  var PROFILE_QUERY = `
query Profile {
  me {
    profile { fullName playerName }
  }
}
`;
  var WHO_QUERY = `
query Who($timeFrom: DateTime) {
  me {
    profile { fullName playerName }
    activities(skip: 0, take: 1, timeFrom: $timeFrom) {
      totalCount
      items {
        time
        ... on RangePracticeActivity { location { name } }
      }
    }
  }
}
`;
  var ACTIVITIES_QUERY = `
query Activities($skip: Int, $take: Int, $timeFrom: DateTime) {
  me {
    activities(skip: $skip, take: $take, timeFrom: $timeFrom) {
      totalCount
      items {
        __typename id time kind
        ... on RangePracticeActivity { location { name } }
      }
    }
  }
}
`;
  var ACTIVITIES_WINDOW_QUERY = ACTIVITIES_QUERY.replace("query Activities(", "query ActivitiesWindow(").replace("$timeFrom: DateTime)", "$timeFrom: DateTime, $timeTo: DateTime)").replace("timeFrom: $timeFrom)", "timeFrom: $timeFrom, timeTo: $timeTo)");
  var COACH_ACTIVITIES_QUERY = coachActivitiesQuery(false);
  var COACH_ACTIVITIES_CARDS_QUERY = coachActivitiesQuery(true);
  function coachActivitiesQuery(cards) {
    const items = cards ? "items { id time ... on CoursePlayActivity { scorecard { id } } }" : "items { id time }";
    return `
query CoachActivities($skip: Int, $take: Int, $timeFrom: DateTime, $timeTo: DateTime) {
  me {
    students {
      activities(skip: $skip, take: $take, timeFrom: $timeFrom, timeTo: $timeTo) {
        totalCount
        ${items}
      }
    }
  }
}
`;
  }
  var PUPIL_LIST_QUERY = pupilActivitiesQuery(false, "PupilActivityList");
  var PUPIL_LIST_ROUNDS_QUERY = pupilActivitiesQuery(true, "PupilActivityList");
  var PUPIL_ACTIVITIES_QUERY = pupilActivitiesQuery(false);
  var PUPIL_ACTIVITIES_ROUNDS_QUERY = pupilActivitiesQuery(true);
  function pupilActivitiesQuery(cards, name = "PupilActivities") {
    const round = cards ? "\n          ... on CoursePlayActivity { scorecard { id } }" : "";
    const to = name === "PupilActivities" ? ["", ""] : [", $timeTo: DateTime", ", timeTo: $timeTo"];
    return `
query ${name}($skip: Int, $take: Int, $timeFrom: DateTime${to[0]}) {
  me {
    students {
      activities(skip: $skip, take: $take, timeFrom: $timeFrom${to[1]}) {
        totalCount
        items {
          __typename id time kind
          player { id fullName playerName }
          ... on RangePracticeActivity { location { name } }${round}
        }
      }
    }
  }
}
`;
  }
  var PUPILS_QUERY = `
query Pupils($skip: Int, $take: Int) {
  me {
    students {
      search(skip: $skip, take: $take) {
        totalCount
        items { id player { id fullName playerName email } }
      }
    }
  }
}
`;
  var BAY_FIELDS = [
    "clubSpeed",
    "clubPath",
    "faceAngle",
    "ballSpeed",
    "smashFactor",
    "carry",
    "total",
    "carrySide",
    "totalSide",
    "launchAngle",
    "spinRate",
    "spinAxis",
    "curve"
  ];
  var DELIVERY_FIELDS = ["attackAngle", "dynamicLoft", "lowPointDistance", "lowPointHeight", "lowPointSide"];
  var IMPACT_FIELDS = ["impactOffset", "impactHeight", "launchDirection"];
  var OPTIONAL_FIELDS = [IMPACT_FIELDS, DELIVERY_FIELDS];
  function bayFields(refused = []) {
    return [...BAY_FIELDS, ...[...DELIVERY_FIELDS, ...IMPACT_FIELDS].filter((f) => !refused.includes(f))];
  }
  var BAY_MEASUREMENT = bayFields().join(" ");
  var OWN_FIELDS = [...BAY_FIELDS, ...DELIVERY_FIELDS, ...IMPACT_FIELDS, "targetDistance"];
  var RANGE_MEASUREMENT = `
  ballSpeed carry total carrySide totalSide
  launchAngle ballSpin spinAxis curve
`;
  var RANGE_TYPES = /* @__PURE__ */ new Set(["RangePracticeActivity", "RangeFindMyDistanceActivity"]);
  var SESSION_TYPES = /* @__PURE__ */ new Set([
    ...RANGE_TYPES,
    "SimulatorSessionActivity",
    "ShotAnalysisSessionActivity",
    "MapMyBagSessionActivity",
    "VirtualRangeSessionActivity"
  ]);
  function isTypeName(type) {
    return typeof type === "string" && /^[A-Z][A-Za-z0-9_]{0,79}$/.test(type);
  }
  function sessionQuery(type, opts = {}) {
    const on = typeof type === "string" && SESSION_TYPES.has(type) ? type : opts.own && isTypeName(type) ? type : "SessionActivity";
    const measurement = opts.fields ? opts.fields.join(" ") : RANGE_TYPES.has(on) ? RANGE_MEASUREMENT : BAY_MEASUREMENT;
    return `
query Session($id: ID!) {
  node(id: $id) {
    __typename
    ... on ${on} { id time kind strokes { time club measurement { ${measurement} } } }
  }
}
`;
  }
  var ROUNDS_QUERY = `
query Rounds($skip: Int, $take: Int) {
  me {
    scorecards(skip: $skip, take: $take, completed: true) {
      id createdAt startedAt
      course { displayName }
      teeName par numberOfHolesPlayed grossScore toPar
      stat {
        driveAverage numberOfPutts greenInRegulation
        fairwayHitFairway fairwayHitLeft fairwayHitRight
      }
      holes { holeNumber par grossScore putts greenInRegulation }
    }
  }
}
`;
  function roundShotsQuery(measurement) {
    return `
query RoundShots($skip: Int, $take: Int) {
  me {
    scorecards(skip: $skip, take: $take, completed: true) {
      id createdAt startedAt
      holes {
        holeNumber
        pinPosition { x z }
        shots {
          shotNumber club launchLie finalLie shotResult shotsToAdd
          dropPosition { x }
          launchPosition { x z }
          finalPosition { x z }
          measurement { ${measurement} }
        }
      }
    }
  }
}
`;
  }
  var ROUND_SHOT_DISTANCES = "carry total targetDistance distanceFromPinTotal";
  var ROUND_SHOTS_QUERY = roundShotsQuery(ROUND_SHOT_DISTANCES);
  var MEASURED_FIELDS = [
    "clubSpeed",
    "clubPath",
    "faceAngle",
    "ballSpeed",
    "smashFactor",
    "carrySide",
    "totalSide",
    "launchAngle",
    "spinRate",
    "spinAxis",
    "curve",
    ...DELIVERY_FIELDS,
    ...IMPACT_FIELDS
  ];
  function pupilRoundQuery(fields) {
    const measurement = [ROUND_SHOT_DISTANCES, ...fields].join(" ");
    return `
query PupilRound($id: ID!) {
  node(id: $id) {
    __typename
    ... on Scorecard {
      id createdAt startedAt isCompleted
      course { displayName }
      teeName par numberOfHolesPlayed grossScore toPar
      stat {
        driveAverage numberOfPutts greenInRegulation
        fairwayHitFairway fairwayHitLeft fairwayHitRight
      }
      holes {
        holeNumber par grossScore putts greenInRegulation
        pinPosition { x z }
        shots {
          shotNumber club launchLie finalLie shotResult shotsToAdd
          dropPosition { x }
          launchPosition { x z }
          finalPosition { x z }
          measurement { ${measurement} }
        }
      }
    }
  }
}
`;
  }
  function roundShotsMeasuredQuery(fields) {
    return roundShotsQuery([ROUND_SHOT_DISTANCES, ...fields].join(" "));
  }
  var ROUND_SHOTS_MEASURED_QUERY = roundShotsMeasuredQuery(MEASURED_FIELDS);

  // packages/provider-trackman/src/fetch.ts
  var DAY3 = 864e5;
  var PAGE = 100;
  var ROUNDS_PAGE = 50;
  var ROUNDS_PAGE_ROUTINE = 10;
  var MAX_ROUNDS = 200;
  var MAX_STROKES_PER_SESSION = 2e3;
  var SHOT_PAGE = 5;
  var SHOT_PAGES = 2;
  var SHOT_PAGES_HISTORY = 5;
  var SHOT_SLACK_MS = 2 * DAY3;
  var SHOT_ROUNDS_NEW = 10;
  var SHOTS_OFF_MS = 6 * 36e5;
  var MEASURED_OFF_MS = 24 * 36e5;
  var MAX_SINGLES = 10;
  var MAX_SINGLE_FAILURES = 3;
  var MAX_SAMPLES = 2;
  var MAX_REFUSALS = 4;
  var LIST_REUSE_MS = 12 * 36e5;
  var AROUND_ABOVE_MS = DAY3;
  var AROUND_BELOW_MS = 60 * DAY3;
  var MAX_TYPE_REFUSALS = 1;
  var MAX_UNTYPED = 50;
  var MAX_TYPE_FAILURES = 3;
  var OTHERS_CHECK_PAGES = 20;
  var MAX_OTHERS2 = 4e3;
  var PUPIL_PAGES = 20;
  var PUPIL_LIST_PAGES = 10;
  var MAX_THIN_LISTED = 1e4;
  var MAX_PUPILS_FAILED = 100;
  var MAX_PUPIL_ROUNDS = 100;
  var PUPIL_NAMES_MS = 6 * 36e5;
  var MAX_LISTED = 2e3;
  var MAX_PEOPLE = 1e3;
  var MAX_HINT2 = 300;
  var UNFINISHED_WAIT_MS = 6 * 36e5;
  var MAX_CARD_FAILURES = 3;
  var MAX_PUPIL_SKIP = 500;
  var FAILED = /* @__PURE__ */ Symbol("failed");
  var obj3 = (v) => v && typeof v === "object" && !Array.isArray(v) ? v : null;
  function freshState() {
    return { shotsOffUntil: 0, measuredOffUntil: 0, measuredOffOlderUntil: 0, refused: [], refusedSaid: null, sessionRefused: [], list: null, around: null, windowOff: false, coach: false, typeFields: {}, untyped: [], typeFailures: {}, cardsOff: false, cardFailures: 0, pupilSkip: {} };
  }
  function earlier(a, b) {
    const t2 = when2(b);
    if (!t2) return a;
    return a === null || ms(t2) < ms(a) ? t2 : a;
  }
  var troubleWithTrackman = (e) => e instanceof ProviderAuthError || e instanceof ProviderBlockedError || e instanceof ProviderUnavailableError || e instanceof GuardLimitError || e instanceof GuardStorageError;
  var ActivityList = class {
    constructor(ctx, token, since, from2, window2 = null) {
      this.ctx = ctx;
      this.token = token;
      this.since = since;
      this.window = window2;
      if (from2) {
        for (const a of from2.items) {
          const id = externalId(a.id);
          if (id !== null && !this.ids.has(id)) {
            this.ids.add(id);
            this.items.push(a);
          }
        }
        if (typeof from2.next === "number" && Number.isInteger(from2.next) && from2.next >= 0) this.skip = from2.next;
        else this.done = true;
      }
    }
    ctx;
    token;
    since;
    window;
    items = [];
    /** The list is through (its last page came). */
    done = false;
    skip = 0;
    ids = /* @__PURE__ */ new Set();
    /** The next page; false once the list is through. */
    async next() {
      if (this.done) return false;
      const vars = () => ({ skip: this.skip, take: PAGE, timeFrom: this.since });
      let data = null;
      if (this.window) {
        try {
          data = await query(this.ctx, "list", this.token, ACTIVITIES_WINDOW_QUERY, { ...vars(), timeTo: this.window.to }, { partialOk: false });
        } catch (e) {
          if (!refusesQuestion(e)) throw e;
          this.window.refused();
          this.window = null;
          this.skip = 0;
        }
      }
      data ??= await query(this.ctx, "list", this.token, ACTIVITIES_QUERY, vars(), { partialOk: false });
      const block = obj3(obj3(data.me)?.activities);
      if (!block || !Array.isArray(block.items)) throw new ProviderError("Trackman sent no activity list.");
      for (const i of block.items) {
        const a = obj3(i);
        const id = a ? externalId(a.id) : null;
        if (a && id !== null && !this.ids.has(id)) {
          this.ids.add(id);
          this.items.push(a);
        }
      }
      const total = block.totalCount;
      this.skip += PAGE;
      if (block.items.length < PAGE || typeof total === "number" && this.skip >= total) this.done = true;
      return true;
    }
    /** The rest of the list. */
    async all() {
      while (await this.next()) ;
      return this.items;
    }
  };
  async function listOthers(ctx, token, from2, to, maxPages, state) {
    const ids2 = [];
    const cards = [];
    for (let page = 0; ; page += 1) {
      if (page >= maxPages) return { ids: ids2, cards, told: true, coach: true, complete: false };
      let data;
      const vars = { skip: page * PAGE, take: PAGE, timeFrom: from2, ...to ? { timeTo: to } : {} };
      try {
        data = (await askNamingCards(ctx, "others", token, COACH_ACTIVITIES_CARDS_QUERY, COACH_ACTIVITIES_QUERY, vars, state)).data;
      } catch (e) {
        if (stopsTheFetch(e) && !isRefusal(e)) throw e;
        return { ids: ids2, cards, told: false, coach: page > 0, complete: false };
      }
      const me = obj3(data.me);
      if (!me) return { ids: ids2, cards, told: false, coach: page > 0, complete: false };
      const students = me.students;
      if (students === null || students === void 0) {
        return page === 0 ? { ids: ids2, cards, told: true, coach: false, complete: true } : { ids: ids2, cards, told: false, coach: true, complete: false };
      }
      const block = obj3(obj3(students)?.activities);
      if (!block || !Array.isArray(block.items)) return { ids: ids2, cards, told: false, coach: true, complete: false };
      for (const i of block.items) {
        const id = externalId(obj3(i)?.id);
        if (id !== null) ids2.push(id);
        const card = cardOf(i);
        if (card !== null) cards.push(card);
      }
      const total = block.totalCount;
      if (block.items.length < PAGE || typeof total === "number" && (page + 1) * PAGE >= total) {
        return { ids: ids2, cards, told: true, coach: true, complete: true };
      }
    }
  }
  var isRefusal = (e) => e instanceof ProviderUnavailableError && e.message === "Trackman HTTP 400";
  var refusesQuestion = (e) => isRefusal(e) || e instanceof TrackmanAnswerError && !e.executed;
  function cardOf(item) {
    return externalId(obj3(obj3(item)?.scorecard)?.id);
  }
  async function askNamingCards(ctx, kind, token, withCards, plain, vars, state) {
    if (!state.cardsOff) {
      try {
        const data = await query(ctx, kind, token, withCards, vars, { partialOk: false });
        state.cardFailures = 0;
        return { data, cards: true };
      } catch (e) {
        if (stopsTheFetch(e) && !isRefusal(e)) throw e;
        state.cardFailures += 1;
        if (refusesQuestion(e) || state.cardFailures >= MAX_CARD_FAILURES) state.cardsOff = true;
      }
    }
    return { data: await query(ctx, kind, token, plain, vars, { partialOk: false }), cards: false };
  }
  var OPTIONAL = new Set(OPTIONAL_FIELDS.flat());
  function newestOptional(asked) {
    for (const group of OPTIONAL_FIELDS) {
      const left = group.filter((f) => asked.includes(f));
      if (left.length) return left;
    }
    return [];
  }
  function refusedOptional(e, refused) {
    const asked = [...OPTIONAL].filter((f) => !refused.includes(f));
    if (isRefusal(e)) return newestOptional(asked);
    if (!(e instanceof TrackmanAnswerError) || e.executed) return [];
    const said = e.messages.join("; ");
    return asked.filter((f) => new RegExp(`\\b${f}\\b`).test(said));
  }
  async function fetchSession(ctx, token, item, state) {
    let node;
    const own = await ownType(ctx, token, item, state);
    if (own === FAILED) return null;
    if (own) return own;
    const range = typeof item.__typename === "string" && RANGE_TYPES.has(item.__typename);
    for (let refusals = 0; ; refusals += 1) {
      const gql = sessionQuery(item.__typename, range ? {} : { fields: bayFields(state.sessionRefused) });
      try {
        try {
          node = (await query(ctx, "session", token, gql, { id: item.id }, { partialOk: false })).node;
        } catch (e) {
          const named2 = range ? [] : refusedOptional(e, state.sessionRefused);
          if (named2.length && refusals < MAX_REFUSALS) {
            state.sessionRefused.push(...named2);
            continue;
          }
          if (stopsTheFetch(e)) throw e;
          node = (await query(ctx, "session", token, gql, { id: item.id })).node;
        }
      } catch (e) {
        if (stopsTheFetch(e)) throw e;
        return null;
      }
      break;
    }
    const n = obj3(node);
    if (!n) return null;
    if (!("strokes" in n)) return { activity: item, node: { strokes: [] } };
    if (!Array.isArray(n.strokes)) return null;
    const strokes = n.strokes.filter((s) => !!obj3(s)).slice(0, MAX_STROKES_PER_SESSION);
    return { activity: item, node: { strokes } };
  }
  async function ownType(ctx, token, item, state) {
    const type = item.__typename;
    if (!isTypeName(type) || SESSION_TYPES.has(type) || type === "SessionActivity" || state.untyped.includes(type)) return null;
    let fields = state.typeFields[type] ?? OWN_FIELDS.filter((f) => !state.sessionRefused.includes(f));
    let deliveryRefusals = 0;
    for (let refusals = 0; ; refusals += 1) {
      try {
        const data = await query(ctx, "session", token, sessionQuery(type, { own: true, fields }), { id: item.id }, { partialOk: false });
        const n = obj3(data.node);
        if (!n || !Array.isArray(n.strokes)) return null;
        state.typeFields[type] = fields;
        delete state.typeFailures[type];
        return { activity: item, node: { strokes: n.strokes.filter((s) => !!obj3(s)).slice(0, MAX_STROKES_PER_SESSION) } };
      } catch (e) {
        const refused400 = isRefusal(e) ? newestOptional(fields) : [];
        if (refused400.length && deliveryRefusals < MAX_REFUSALS) {
          deliveryRefusals += 1;
          refusals -= 1;
          for (const f of refused400) if (!state.sessionRefused.includes(f)) state.sessionRefused.push(f);
          fields = fields.filter((f) => !refused400.includes(f));
          continue;
        }
        if (stopsTheFetch(e)) throw e;
        if (e instanceof TrackmanAnswerError && e.executed) {
          const n = (state.typeFailures[type] ?? 0) + 1;
          if (n < MAX_TYPE_FAILURES) {
            state.typeFailures[type] = n;
            return FAILED;
          }
        }
        delete state.typeFailures[type];
        const said = e instanceof TrackmanAnswerError && e.messages.length ? e.messages.join("; ") : e instanceof Error ? e.message : String(e);
        const named2 = fields.filter((f) => new RegExp(`\\b${f}\\b`).test(said));
        const delivery = named2.length > 0 && named2.every((f) => OPTIONAL.has(f));
        if (delivery && deliveryRefusals < MAX_REFUSALS && named2.length < fields.length) {
          deliveryRefusals += 1;
          refusals -= 1;
          for (const f of named2) if (!state.sessionRefused.includes(f)) state.sessionRefused.push(f);
          fields = fields.filter((f) => !named2.includes(f));
          continue;
        }
        if (named2.length && refusals < MAX_TYPE_REFUSALS && named2.length < fields.length) {
          fields = fields.filter((f) => !named2.includes(f));
          continue;
        }
        if (state.untyped.length < MAX_UNTYPED) state.untyped.push(type);
        delete state.typeFields[type];
        return null;
      }
    }
  }
  async function fetchRounds(ctx, token, since, known, page, others) {
    const rounds = [];
    let oldest = null;
    let more = false;
    const from2 = ms(since);
    for (let skip = 0; rounds.length < MAX_ROUNDS; skip += page) {
      const data = await query(ctx, "rounds", token, ROUNDS_QUERY, { skip, take: page });
      const cards = obj3(data.me)?.scorecards;
      const list2 = Array.isArray(cards) ? cards : [];
      let reachedStart = false;
      for (const c of list2) {
        const sc = obj3(c);
        const id = sc ? externalId(sc.id) : null;
        if (!sc || id === null) continue;
        const played = when2(sc.startedAt) ?? when2(sc.createdAt);
        if (played && ms(played) < from2) {
          reachedStart = true;
          continue;
        }
        if (others.has(id)) continue;
        if (!known.has(id)) {
          if (rounds.length >= MAX_ROUNDS) {
            more = true;
            break;
          }
          rounds.push(sc);
        }
        oldest = earlier(oldest, played);
      }
      if (list2.length < page || reachedStart || more) break;
    }
    return { rounds, more, oldest };
  }
  async function fetchOlderRounds(ctx, token, since, known, skip, others) {
    const rounds = [];
    let oldest = null;
    let ended = false;
    const from2 = ms(since);
    const page = PLAN_RULES.history_rounds_page;
    for (let i = 0; i < PLAN_RULES.history_rounds_pages && !ended; i += 1) {
      const data = await query(ctx, "rounds", token, ROUNDS_QUERY, { skip: skip + i * page, take: page });
      const cards = obj3(data.me)?.scorecards;
      if (!Array.isArray(cards)) throw new ProviderError("Trackman sent no scorecards.");
      for (const c of cards) {
        const sc = obj3(c);
        const id = sc ? externalId(sc.id) : null;
        if (!sc || id === null) continue;
        const played = when2(sc.startedAt) ?? when2(sc.createdAt);
        if (played && ms(played) < from2) {
          ended = true;
          continue;
        }
        if (others.has(id)) continue;
        if (!known.has(id) && rounds.length < MAX_ROUNDS) rounds.push(sc);
        oldest = earlier(oldest, played);
      }
      if (cards.length < page) ended = true;
    }
    return { rounds, ended, oldest };
  }
  async function fetchRoundShots(ctx, token, want, pages, state) {
    const got = [];
    const found = /* @__PURE__ */ new Set();
    const listed = /* @__PURE__ */ new Set();
    const times = [...want.values()].map((w) => ms(w.played));
    const dated = times.length > 0 && times.every((t2) => !Number.isNaN(t2));
    const newest = dated ? Math.max(...times) : Number.NaN;
    const oldest = dated ? Math.min(...times) : Number.NaN;
    const places = [...want.values()].map((w) => w.at);
    const placed = places.length > 0 && places.every((at) => typeof at === "number" && Number.isFinite(at) && at >= 0);
    const start = placed ? Math.max(0, Math.floor(Math.min(...places) / SHOT_PAGE) - 1) : 0;
    let seenNewest = Number.NEGATIVE_INFINITY;
    let seenOldest = Number.POSITIVE_INFINITY;
    let asked = 0;
    const older = ctx.reason === "backfill";
    let measuredFirst = ctx.now() >= Math.max(state.measuredOffUntil, older ? state.measuredOffOlderUntil : 0);
    const off = () => {
      measuredFirst = false;
      if (older) state.measuredOffOlderUntil = ctx.now() + MEASURED_OFF_MS;
      else state.measuredOffUntil = ctx.now() + MEASURED_OFF_MS;
    };
    let refusals = 0;
    let singles = 0;
    let singleFailures = 0;
    let sent = false;
    let trouble;
    let samples = 0;
    let unsure = false;
    let left = [];
    const ask = async (page) => {
      const vars = { skip: page * SHOT_PAGE, take: SHOT_PAGE };
      while (measuredFirst) {
        const fields = MEASURED_FIELDS.filter((f) => !state.refused.includes(f));
        try {
          const data = await query(ctx, "round_shots", token, roundShotsMeasuredQuery(fields), vars, { partialOk: false });
          return { data, measured: true, failed: false };
        } catch (e) {
          const refused400 = isRefusal(e) ? newestOptional(fields) : [];
          if (refused400.length && refusals < MAX_REFUSALS) {
            refusals += 1;
            asked += 1;
            state.refusedSaid = (e instanceof Error ? e.message : String(e)).slice(0, 300);
            state.refused.push(...refused400);
            continue;
          }
          if (stopsTheFetch(e)) throw e;
          const said = (e instanceof Error ? e.message : String(e)).slice(0, 300);
          state.refusedSaid = said;
          const named2 = fields.filter((f) => new RegExp(`\\b${f}\\b`).test(said));
          asked += 1;
          if (named2.length && refusals < MAX_REFUSALS) {
            refusals += 1;
            state.refused.push(...named2);
            continue;
          }
          const data = await query(ctx, "round_shots", token, ROUND_SHOTS_QUERY, vars);
          return { data, measured: false, failed: true };
        }
      }
      return { data: await query(ctx, "round_shots", token, ROUND_SHOTS_QUERY, vars), measured: false, failed: false };
    };
    const single = async (at, id) => {
      singles += 1;
      const fields = MEASURED_FIELDS.filter((f) => !state.refused.includes(f));
      try {
        const data = await query(ctx, "round_shots", token, roundShotsMeasuredQuery(fields), { skip: at, take: 1 }, { partialOk: false });
        const cards = obj3(data.me)?.scorecards;
        const sc = obj3(Array.isArray(cards) ? cards[0] : null);
        if (!sc || externalId(sc.id) !== id || !Array.isArray(sc.holes)) return null;
        sent = true;
        singleFailures = 0;
        return sc.holes;
      } catch (e) {
        if (e instanceof Cancelled || e instanceof GuardLimitError || e instanceof GuardStorageError || e instanceof ProviderAuthError) throw e;
        if (stopsTheFetch(e)) trouble = e;
        else singleFailures += 1;
        return null;
      }
    };
    const valuesOf = async ({ at, round }) => {
      const holes = await single(at, round.id);
      if (holes) Object.assign(round, { holes, measured: true });
      return !!holes;
    };
    const oneByOne = async (rounds) => {
      for (const [i, g] of rounds.entries()) {
        if (trouble !== void 0 || singles >= MAX_SINGLES || singleFailures >= MAX_SINGLE_FAILURES) {
          left.push(...rounds.slice(i));
          return;
        }
        await valuesOf(g);
      }
    };
    const sample = async (rounds) => {
      const g = rounds.at(-1);
      if (!g) return;
      const rest2 = rounds.slice(0, -1);
      samples += 1;
      if (await valuesOf(g)) {
        unsure = false;
        measuredFirst = true;
        await oneByOne(rest2);
        return;
      }
      left.push(...rest2);
      if (trouble === void 0 && samples >= MAX_SAMPLES) {
        unsure = false;
        off();
      }
    };
    const read = async (page) => {
      asked += 1;
      const { data, measured: measured2, failed } = await ask(page);
      const cards = obj3(data.me)?.scorecards;
      const list2 = Array.isArray(cards) ? cards : [];
      let top = Number.NaN;
      let bottom = Number.NaN;
      if (measured2 && list2.length) sent = true;
      const again = [];
      for (const [i, c] of list2.entries()) {
        const sc = obj3(c);
        const id = sc ? externalId(sc.id) : null;
        if (!sc || id === null) continue;
        const t2 = ms(when2(sc.startedAt) ?? when2(sc.createdAt));
        if (!Number.isNaN(t2)) {
          top = Number.isNaN(top) ? t2 : Math.max(top, t2);
          bottom = Number.isNaN(bottom) ? t2 : Math.min(bottom, t2);
        }
        listed.add(id);
        if (!want.has(id) || found.has(id) || !Array.isArray(sc.holes)) continue;
        found.add(id);
        const told2 = { ...state.refused.length ? { refused: [...state.refused] } : {}, ...state.refusedSaid ? { said: state.refusedSaid } : {} };
        const round = { id, holes: sc.holes, measured: measured2, ...told2 };
        got.push(round);
        if (failed || unsure) again.push({ at: page * SHOT_PAGE + i, round });
      }
      if (failed) {
        if (list2.length <= 1) singleFailures = sent ? 0 : MAX_SINGLE_FAILURES;
        else await oneByOne(again);
        if (!sent && trouble === void 0 && singleFailures >= MAX_SINGLE_FAILURES) {
          unsure = true;
          measuredFirst = false;
        }
      } else if (unsure) await sample(again);
      if (!Number.isNaN(top)) {
        seenNewest = Math.max(seenNewest, top);
        seenOldest = Math.min(seenOldest, bottom);
      }
      return { top, bottom, end: list2.length < SHOT_PAGE };
    };
    const allListed = () => [...want.keys()].every((id) => listed.has(id));
    let lo = start;
    let hi = start;
    let last2;
    try {
      const first2 = await read(start);
      let back = first2;
      while (trouble === void 0 && dated && lo > 0 && start - lo < 2 && asked < pages && !allListed() && !(back.top >= newest)) {
        lo -= 1;
        back = await read(lo);
      }
      last2 = first2;
      while (trouble === void 0 && !last2.end && asked < pages && !allListed() && !(dated && last2.bottom < oldest - SHOT_SLACK_MS)) {
        hi += 1;
        last2 = await read(hi);
      }
      while (unsure && trouble === void 0 && left.length) {
        const rounds = left;
        left = [];
        await sample(rounds);
      }
      if (unsure && trouble === void 0) off();
      if (samples > 0 && measuredFirst && trouble === void 0) await oneByOne(left.splice(0));
    } catch (e) {
      if (!got.length) throw e;
      return { got, none: [], stopped: e, trouble: void 0 };
    }
    const covered = (t2) => (lo === 0 || t2 < seenNewest - SHOT_SLACK_MS) && (last2.end || t2 > seenOldest + SHOT_SLACK_MS);
    return {
      got,
      none: [...want.entries()].filter(([id, w]) => !listed.has(id) && covered(ms(w.played))).map(([id]) => id),
      stopped: void 0,
      trouble
    };
  }
  function aroundOf(plan, since, thinBefore) {
    const starts = plan.sessions_wanted.map((w) => ms(w.started_at));
    if (!starts.length || starts.some((t2) => !Number.isFinite(t2))) return null;
    const oldest = Math.min(...starts);
    const newest = Math.max(...starts);
    if (thinBefore !== null && !(oldest >= thinBefore)) return null;
    const iso = (t2) => new Date(t2).toISOString();
    return { from: iso(Math.max(ms(since), oldest - AROUND_BELOW_MS)), to: iso(newest + AROUND_ABOVE_MS), oldest, newest };
  }
  async function fetchForPlan(plan, token, ctx, state) {
    const now = ctx.now();
    const since = plan.since ?? new Date(now - PLAN_RULES.recent_days * DAY3).toISOString();
    const days = (now - ms(since)) / DAY3;
    const known = new Set(plan.known_ids);
    const skipIds = new Set(plan.give_up);
    const maxSessions2 = Math.min(plan.max_sessions ?? PLAN_RULES.sync_max_sessions, 1e3);
    const backfill = ctx.reason === "backfill";
    const again = new Set(backfill ? plan.sessions_wanted.map((w) => w.external_id) : []);
    const againAsked = again.size ? [] : null;
    const shotsOnly = backfill && maxSessions2 === 0 && again.size === 0;
    const thinBefore = backfill && plan.thin ? ms(plan.thin.before) : null;
    const beforeLine = (item) => {
      if (thinBefore === null || !Number.isFinite(thinBefore)) return false;
      const t2 = when2(item.time);
      return t2 !== null && ms(t2) < thinBefore;
    };
    const named2 = new Set(plan.sessions_wanted.map((w) => w.external_id));
    let thinListed = null;
    const olderRounds = backfill && plan.rounds && plan.rounds_skip !== void 0;
    let roundsEnd = null;
    const raw = { sessions: [], scorecards: [], round_shots: [], shots_none: [] };
    const failed = [];
    let skippedKnown = 0;
    let more = false;
    let oldest = null;
    let notice;
    let candidates = null;
    let oldestListed = null;
    const others = new Set(backfill && state.list ? state.list.others : []);
    let othersTold = false;
    let checked = false;
    let stopped = false;
    let list2 = null;
    let listOthersSeen = [];
    let listAt = now;
    let listFrom = since;
    let listTo = null;
    const keepList = () => {
      if (around) {
        if (list2 && othersTold && listTo !== null) state.around = { since: listFrom, to: listTo, items: list2.items, others: listOthersSeen, at: listAt, ...list2.done ? {} : { next: list2.skip } };
        return;
      }
      if (list2 && backfill && othersTold) {
        state.list = { since, items: list2.items, others: listOthersSeen, at: listAt, ...list2.done ? {} : { next: list2.skip } };
      }
    };
    let holdBack = false;
    const around = backfill && maxSessions2 === 0 && again.size > 0 && !olderRounds ? aroundOf(plan, since, thinBefore) : null;
    try {
      if (olderRounds) {
        try {
          const got = await fetchOlderRounds(ctx, token, since, known, plan.rounds_skip ?? 0, others);
          raw.scorecards = got.rounds;
          roundsEnd = got.ended;
        } catch (e) {
          if (stopsTheFetch(e)) throw e;
          notice = { code: "partial", message: "The older scorecards could not be listed this time." };
        }
      }
      let activities = [];
      if (plan.coach === true) state.coach = true;
      if (!shotsOnly) {
        const fresh = (l) => !!l && now - l.at < LIST_REUSE_MS && now >= l.at;
        const holds = (l) => {
          const ids2 = new Set(l.items.map((a) => externalId(a.id)));
          if ([...again].every((id) => ids2.has(id))) return true;
          return !!around && l.next === void 0 && ms(l.since) <= around.oldest && (l.to === void 0 || ms(l.to) >= around.newest);
        };
        const cached = around ? [state.around, state.list].find((l) => fresh(l) && holds(l)) ?? null : backfill && fresh(state.list) && Math.abs(ms(state.list.since) - ms(since)) < 2 * DAY3 ? state.list : null;
        if (around) {
          listFrom = cached?.since ?? around.from;
          listTo = cached ? cached.to ?? null : around.to;
        }
        const window2 = () => listTo !== null && !state.windowOff ? { to: listTo, refused: () => void (state.windowOff = true) } : null;
        if (cached) {
          list2 = new ActivityList(ctx, token, listFrom, cached, window2());
          listAt = cached.at;
          listOthersSeen = cached.others;
          activities = list2.items;
          for (const id of cached.others) others.add(id);
          othersTold = true;
        } else {
          const got = await listOthers(ctx, token, listFrom, listTo, Number.POSITIVE_INFINITY, state);
          if (got.coach) state.coach = true;
          for (const id of [...got.ids, ...got.cards]) others.add(id);
          othersTold = got.told;
          holdBack = !got.told && state.coach;
          list2 = new ActivityList(ctx, token, listFrom, void 0, window2());
          listOthersSeen = [...others];
          if (holdBack && !around) await list2.all();
          else if (!holdBack) activities = list2.items;
        }
        if (holdBack) {
          more = true;
          notice = { code: "partial", message: "Trackman didn't say this time which sessions are a coach's lessons for pupils: the sessions come with a later sync." };
        }
      }
      let asked = 0;
      let againLeft = again.size;
      for (let i = 0; ; i += 1) {
        if (around && againLeft === 0) break;
        if (i >= activities.length) {
          if (list2 && !list2.done && !holdBack && await list2.next()) {
            i -= 1;
            continue;
          }
          break;
        }
        const item = activities[i];
        const id = externalId(item.id);
        if (others.has(id)) {
          if (again.delete(id)) againLeft -= 1;
          continue;
        }
        if (typeof item.kind === "string" && GAME_KINDS.has(item.kind)) {
          oldest = earlier(oldest, item.time);
          continue;
        }
        if (again.has(id)) {
          again.delete(id);
          againLeft -= 1;
          const got2 = await fetchSession(ctx, token, item, state);
          againAsked?.push(id);
          if (got2) raw.sessions.push(got2);
          continue;
        }
        if (known.has(id)) {
          skippedKnown += 1;
          oldest = earlier(oldest, item.time);
          continue;
        }
        if (skipIds.has(id)) {
          oldest = earlier(oldest, item.time);
          continue;
        }
        if (beforeLine(item)) continue;
        if (asked >= maxSessions2) {
          more = true;
          if (againLeft > 0) continue;
          break;
        }
        asked += 1;
        const got = await fetchSession(ctx, token, item, state);
        oldest = earlier(oldest, item.time);
        if (got) {
          raw.sessions.push(got);
          if (ctx.got) ctx.got({ sessions: toOlmd({ sessions: [got] }).sessions, ...oldest ? { oldest_seen: oldest } : {} });
        } else {
          const started = when2(item.time);
          failed.push({ external_id: id, ...started ? { started_at: started } : {} });
        }
      }
      if (plan.rounds && !olderRounds && !shotsOnly) {
        const got = await fetchRounds(ctx, token, since, known, days <= 30 ? ROUNDS_PAGE_ROUTINE : ROUNDS_PAGE, others);
        raw.scorecards = got.rounds;
        more = more || got.more;
        oldest = earlier(oldest, got.oldest);
      }
      const want = /* @__PURE__ */ new Map();
      if (plan.round_shots && (backfill || now >= state.shotsOffUntil)) {
        if (!backfill) {
          for (const sc of raw.scorecards.slice(0, plan.new_round_shots ?? SHOT_ROUNDS_NEW)) {
            const o = sc;
            want.set(externalId(o.id), { played: when2(o.startedAt) ?? when2(o.createdAt), at: null });
          }
        }
        for (const w of plan.rounds_wanted) want.set(w.external_id, { played: w.played_at ?? null, at: w.newer ?? null });
        for (const id of others) want.delete(id);
      }
      let trouble;
      if (want.size) {
        try {
          const pages = backfill ? SHOT_PAGES_HISTORY : Math.max(SHOT_PAGES, Math.ceil((plan.new_round_shots ?? 0) / SHOT_PAGE));
          const got = await fetchRoundShots(ctx, token, want, pages, state);
          raw.round_shots = got.got;
          raw.shots_none = got.none;
          trouble = got.trouble;
          if (got.stopped !== void 0) throw got.stopped;
        } catch (e) {
          if (e instanceof Cancelled) throw e;
          if (backfill && troubleWithTrackman(e) || e instanceof GuardLimitError || e instanceof GuardStorageError) throw e;
          state.shotsOffUntil = now + SHOTS_OFF_MS;
          notice = { code: "partial", message: "The shots of the rounds could not be fetched this time." };
        }
      }
      if (trouble !== void 0) throw trouble;
      if (list2 && !list2.done && !around) await list2.all();
      if (othersTold && !shotsOnly) {
        const from2 = plan.others_since;
        if (from2 && ms(from2) < ms(since)) {
          try {
            const older = await listOthers(ctx, token, from2, since, OTHERS_CHECK_PAGES, state);
            if (older.coach) state.coach = true;
            for (const id of [...older.ids, ...older.cards]) others.add(id);
            checked = older.told && older.complete;
          } catch (e) {
            if (e instanceof Cancelled) throw e;
          }
        } else checked = !!from2;
      }
    } catch (e) {
      if (e instanceof Cancelled) {
        keepList();
        throw e;
      }
      notice = noticeFor(e, ctx.now());
      more = true;
      stopped = true;
    }
    keepList();
    const whole = list2?.done && !around ? list2.items : null;
    if (whole) {
      candidates = 0;
      if (thinBefore !== null) thinListed = [];
      for (const item of whole) {
        const id = externalId(item.id);
        if (others.has(id)) continue;
        oldestListed = earlier(oldestListed, item.time);
        const game = typeof item.kind === "string" && GAME_KINDS.has(item.kind);
        if (game || known.has(id) || skipIds.has(id)) continue;
        if (beforeLine(item)) {
          if (thinListed && !named2.has(id)) thinListed.push({ external_id: id, started_at: when2(item.time) });
          continue;
        }
        candidates += 1;
      }
      if (holdBack) candidates = null;
    }
    const pupils = plan.pupils && !stopped && !backfill ? await fetchPupils(ctx.older?.() ?? ctx, token, plan.pupils, state) : void 0;
    if (others.size) {
      const mine = (id) => !others.has(externalId(id));
      raw.scorecards = raw.scorecards.filter((sc) => mine(obj3(sc)?.id));
      raw.round_shots = raw.round_shots.filter((r) => mine(r.id));
      raw.shots_none = raw.shots_none.filter((id) => mine(id));
    }
    const { sessions, rounds } = toOlmd(raw);
    const progress = { more_available: more, skipped_known: skippedKnown };
    if (oldest) progress.oldest_seen = oldest;
    if (candidates !== null) progress.sessions_left = Math.max(0, candidates - raw.sessions.length);
    if (oldestListed) progress.oldest_listed = oldestListed;
    if (thinListed && !holdBack) {
      thinListed.sort((a, b) => ms(b.started_at) - ms(a.started_at) || (a.external_id < b.external_id ? 1 : -1));
      progress.thin_listed = thinListed.slice(0, MAX_THIN_LISTED);
    }
    if (roundsEnd !== null) progress.rounds_end = roundsEnd;
    if (againAsked) progress.sessions_asked = againAsked;
    if (others.size) {
      const named3 = [.../* @__PURE__ */ new Set([...plan.known_ids, ...plan.others_ids ?? [], ...plan.rounds_wanted.map((w) => w.external_id)])].filter((id) => others.has(id)).slice(0, MAX_OTHERS2);
      if (named3.length) progress.others = named3;
    }
    if (checked) progress.others_checked = true;
    return { sessions, rounds, failed, progress, ...pupils ? { pupils } : {}, ...notice ? { notice } : {} };
  }
  function playerOf(a) {
    const p = obj3(a.player);
    const id = p ? externalId(p.id) : null;
    return id === null ? null : { id, name: nameOf(p) };
  }
  async function listPupils(ctx, token) {
    const out = /* @__PURE__ */ new Map();
    for (let page = 0; page < PUPIL_LIST_PAGES; page += 1) {
      let data;
      try {
        data = await query(ctx, "pupil_list", token, PUPILS_QUERY, { skip: page * PAGE, take: PAGE }, { partialOk: false });
      } catch (e) {
        const refused = e instanceof ProviderUnavailableError && e.message === "Trackman HTTP 400";
        if (stopsTheFetch(e) && !refused) throw e;
        return out;
      }
      const block = obj3(obj3(obj3(obj3(data.me)?.students)?.search));
      if (!block || !Array.isArray(block.items)) return out;
      for (const i of block.items) {
        const p = obj3(obj3(i)?.player);
        const id = p ? externalId(p.id) : null;
        if (!p || id === null || out.has(id)) continue;
        out.set(id, { name: nameOf(p), email: await emailRef(p.email) });
      }
      const total = block.totalCount;
      if (block.items.length < PAGE || typeof total === "number" && (page + 1) * PAGE >= total) return out;
    }
    return out;
  }
  async function fetchPupilRound(ctx, token, card, state) {
    let fields = ctx.now() >= state.measuredOffUntil ? MEASURED_FIELDS.filter((f) => !state.refused.includes(f)) : [];
    let node = void 0;
    for (let tries = 0; tries < 3 && node === void 0; tries += 1) {
      try {
        node = (await query(ctx, "pupil_round", token, pupilRoundQuery(fields), { id: card }, { partialOk: false })).node ?? null;
      } catch (e) {
        if (stopsTheFetch(e) && !isRefusal(e)) throw e;
        if (!fields.length) return null;
        const said = (e instanceof Error ? e.message : String(e)).slice(0, 300);
        const named2 = fields.filter((f) => new RegExp(`\\b${f}\\b`).test(said));
        if (named2.length && named2.length < fields.length) {
          state.refused.push(...named2.filter((f) => !state.refused.includes(f)));
          fields = fields.filter((f) => !named2.includes(f));
        } else fields = [];
      }
    }
    const sc = obj3(node);
    if (!sc || externalId(sc.id) !== card || !Array.isArray(sc.holes)) return null;
    if (sc.isCompleted === false) return "unfinished";
    return { sc, measured: fields.length > 0 };
  }
  async function fetchPupils(ctx, token, part, state) {
    if (part.list) return fetchPupilsListed(ctx, token, part, part.list, state);
    const known = new Set(part.known_ids);
    const people = /* @__PURE__ */ new Map();
    const failed = [];
    const answer = { people: [] };
    let oldest = null;
    const wanted = [];
    let more = false;
    let complete = false;
    let rounds = true;
    const now = ctx.now();
    for (const [id, until] of Object.entries(state.pupilSkip)) if (until <= now) delete state.pupilSkip[id];
    try {
      for (let page = 0; ; page += 1) {
        if (page >= PUPIL_PAGES) {
          more = true;
          break;
        }
        let data;
        try {
          const got = await askNamingCards(ctx, "pupils", token, PUPIL_ACTIVITIES_ROUNDS_QUERY, PUPIL_ACTIVITIES_QUERY, { skip: page * PAGE, take: PAGE, timeFrom: part.since }, state);
          data = got.data;
          if (!got.cards) rounds = false;
        } catch (e) {
          if (stopsTheFetch(e) && !isRefusal(e)) throw e;
          return { people: [], more: false, complete: false };
        }
        const me = obj3(data.me);
        const students = me?.students;
        if (page === 0 && me && students === null) {
          return { people: [], more: false, complete: true, coach: false };
        }
        const block = obj3(obj3(students)?.activities);
        if (!block || !Array.isArray(block.items)) return { people: [], more: false, complete: false, ...page > 0 ? { coach: true } : {} };
        answer.coach = true;
        for (const i of block.items) {
          const a = obj3(i);
          const id = a ? externalId(a.id) : null;
          if (!a || id === null) continue;
          let card;
          if (typeof a.kind === "string" && GAME_KINDS.has(a.kind)) {
            const c = cardOf(a);
            if (c === null || known.has(c) || c in state.pupilSkip || wanted.some((w) => w.card === c)) continue;
            card = c;
          } else if (known.has(id) || wanted.some((w) => externalId(w.item.id) === id)) continue;
          const who2 = playerOf(a);
          if (!who2) continue;
          if (wanted.length >= part.max_sessions) {
            more = true;
            break;
          }
          wanted.push({ item: a, who: who2, ...card !== void 0 ? { card } : {} });
        }
        if (more) break;
        const total = block.totalCount;
        if (block.items.length < PAGE || typeof total === "number" && (page + 1) * PAGE >= total) {
          complete = true;
          break;
        }
      }
      const names2 = wanted.length ? await listPupils(ctx, token) : /* @__PURE__ */ new Map();
      for (const { item, who: who2, card } of wanted) {
        let person = people.get(who2.id);
        if (!person) {
          const listed = names2.get(who2.id);
          const name = listed?.name ?? who2.name;
          person = { ref: who2.id, ...name ? { name } : {}, ...listed?.email ? { email_ref: listed.email } : {}, sessions: [] };
          people.set(who2.id, person);
        }
        oldest = earlier(oldest, item.time);
        if (card !== void 0) {
          const got2 = await fetchPupilRound(ctx, token, card, state);
          if (got2 === "unfinished") {
            skipFor(state, card, now + UNFINISHED_WAIT_MS);
            continue;
          }
          if (got2 && scorecard(got2.sc) === null) {
            skipFor(state, card, Number.POSITIVE_INFINITY);
            continue;
          }
          const round = got2 ? toOlmd({ scorecards: [got2.sc], round_shots: [{ id: card, holes: got2.sc.holes, measured: got2.measured, ...told(state, got2.measured) }] }).rounds[0] : void 0;
          if (round && (person.rounds?.length ?? 0) < MAX_PUPIL_ROUNDS) (person.rounds ??= []).push(round);
          else if (round) more = true;
          else if (failed.length < MAX_PUPILS_FAILED) {
            const started = when2(item.time);
            failed.push({ external_id: card, ...started ? { started_at: started } : {} });
            more = true;
          }
          continue;
        }
        const got = await fetchSession(ctx, token, item, state);
        if (got) person.sessions.push(...toOlmd({ sessions: [got] }).sessions);
        else if (failed.length < MAX_PUPILS_FAILED) {
          const started = when2(item.time);
          failed.push({ external_id: externalId(item.id), ...started ? { started_at: started } : {} });
          more = true;
        }
      }
    } catch (e) {
      if (e instanceof Cancelled) throw e;
      more = true;
      complete = false;
    }
    answer.people = [...people.values()];
    answer.more = more;
    answer.complete = complete && !more;
    if (rounds && answer.coach) answer.rounds = true;
    if (oldest) answer.oldest_seen = oldest;
    if (failed.length) answer.failed = failed;
    return answer;
  }
  function hintOf(a) {
    const pick = (v, most) => typeof v === "string" && v.trim() ? v.trim().slice(0, most) : null;
    const h2 = JSON.stringify([pick(a.__typename, 80), pick(a.kind, 40), pick(obj3(a.location)?.name, 120)]);
    return h2 === "[null,null,null]" || h2.length > MAX_HINT2 ? void 0 : h2;
  }
  function activityOf(w, listed) {
    const seen = listed.get(w.external_id);
    if (seen) return seen;
    let said = null;
    try {
      said = w.hint ? JSON.parse(w.hint) : null;
    } catch {
      said = null;
    }
    const [type, kind, place] = Array.isArray(said) ? said : [];
    return {
      id: w.external_id,
      time: w.started_at,
      ...isTypeName(type) ? { __typename: type } : {},
      ...typeof kind === "string" ? { kind } : {},
      ...typeof place === "string" ? { location: { name: place } } : {}
    };
  }
  async function pupilNames(ctx, token, refs, state) {
    const kept = state.pupilNames;
    const now = ctx.now();
    if (kept && now - kept.at < PUPIL_NAMES_MS && [...refs].every((r) => kept.names.has(r))) return kept.names;
    const names2 = await listPupils(ctx, token);
    if (names2.size) state.pupilNames = { at: now, names: names2 };
    return names2.size || !kept ? names2 : kept.names;
  }
  async function fetchPupilsListed(ctx, token, part, list2, state) {
    const answer = { people: [] };
    const listed = [];
    const byId = /* @__PURE__ */ new Map();
    const named2 = /* @__PURE__ */ new Map();
    const people = /* @__PURE__ */ new Map();
    const failed = [];
    const wanted = part.wanted ?? [];
    let oldest = null;
    let complete = false;
    let rounds = true;
    let more = false;
    const now = ctx.now();
    for (const [id, until] of Object.entries(state.pupilSkip)) if (until <= now) delete state.pupilSkip[id];
    try {
      for (let page = 0; page < PUPIL_PAGES; page += 1) {
        let data;
        try {
          const vars = { skip: page * PAGE, take: PAGE, timeFrom: list2.since, ...list2.to ? { timeTo: list2.to } : {} };
          const got = await askNamingCards(ctx, "pupils", token, PUPIL_LIST_ROUNDS_QUERY, PUPIL_LIST_QUERY, vars, state);
          data = got.data;
          if (!got.cards) rounds = false;
        } catch (e) {
          if (stopsTheFetch(e) && !isRefusal(e)) throw e;
          break;
        }
        const me = obj3(data.me);
        const students = me?.students;
        if (page === 0 && me && students === null) return { people: [], listed: [], more: false, complete: true, coach: false };
        const block = obj3(obj3(students)?.activities);
        if (!block || !Array.isArray(block.items)) break;
        answer.coach = true;
        for (const i of block.items) {
          const a = obj3(i);
          const id = a ? externalId(a.id) : null;
          const started = a ? when2(a.time) : null;
          if (!a || id === null || !started) continue;
          oldest = earlier(oldest, started);
          const who2 = playerOf(a);
          if (!who2) continue;
          let ext = id;
          let round = false;
          if (typeof a.kind === "string" && GAME_KINDS.has(a.kind)) {
            const c = cardOf(a);
            if (c === null) continue;
            ext = c;
            round = true;
          }
          if (byId.has(ext) || listed.length >= MAX_LISTED) continue;
          byId.set(ext, a);
          if (!named2.has(who2.id)) named2.set(who2.id, who2.name);
          const hint = round ? void 0 : hintOf(a);
          listed.push({ external_id: ext, started_at: started, ref: who2.id, ...round ? { round: true } : {}, ...hint ? { hint } : {} });
        }
        const total = block.totalCount;
        if (block.items.length < PAGE || typeof total === "number" && (page + 1) * PAGE >= total) {
          complete = true;
          break;
        }
      }
      const refs = /* @__PURE__ */ new Set([...named2.keys(), ...wanted.map((w) => w.ref)]);
      const names2 = refs.size ? await pupilNames(ctx, token, refs, state) : /* @__PURE__ */ new Map();
      const person = (ref) => {
        let p = people.get(ref);
        if (!p) {
          const kept = names2.get(ref);
          const name = kept?.name ?? named2.get(ref) ?? null;
          p = { ref, ...name ? { name } : {}, ...kept?.email ? { email_ref: kept.email } : {}, sessions: [] };
          people.set(ref, p);
        }
        return p;
      };
      for (const ref of refs) person(ref);
      if (wanted.length > part.max_sessions) more = true;
      for (const w of wanted.slice(0, part.max_sessions)) {
        const p = person(w.ref);
        if (w.round) {
          if (w.external_id in state.pupilSkip) continue;
          const got2 = await fetchPupilRound(ctx, token, w.external_id, state);
          if (got2 === "unfinished") {
            skipFor(state, w.external_id, now + UNFINISHED_WAIT_MS);
            continue;
          }
          if (got2 && scorecard(got2.sc) === null) {
            skipFor(state, w.external_id, Number.POSITIVE_INFINITY);
            continue;
          }
          const round = got2 ? toOlmd({ scorecards: [got2.sc], round_shots: [{ id: w.external_id, holes: got2.sc.holes, measured: got2.measured, ...told(state, got2.measured) }] }).rounds[0] : void 0;
          if (round && (p.rounds?.length ?? 0) < MAX_PUPIL_ROUNDS) (p.rounds ??= []).push(round);
          else {
            if (!round && failed.length < MAX_PUPILS_FAILED) failed.push({ external_id: w.external_id, started_at: w.started_at });
            more = true;
          }
          continue;
        }
        const got = await fetchSession(ctx, token, activityOf(w, byId), state);
        if (got) p.sessions.push(...toOlmd({ sessions: [got] }).sessions);
        else {
          if (failed.length < MAX_PUPILS_FAILED) failed.push({ external_id: w.external_id, started_at: w.started_at });
          more = true;
        }
      }
    } catch (e) {
      if (e instanceof Cancelled) throw e;
      more = true;
      complete = false;
    }
    answer.people = [...people.values()].sort((a, b) => Number(!a.sessions.length && !a.rounds) - Number(!b.sessions.length && !b.rounds)).slice(0, MAX_PEOPLE);
    answer.listed = listed;
    answer.more = more;
    answer.complete = complete;
    if (rounds && answer.coach) answer.rounds = true;
    if (oldest) answer.oldest_seen = oldest;
    if (failed.length) answer.failed = failed;
    return answer;
  }
  function skipFor(state, card, until) {
    state.pupilSkip[card] = until;
    const ids2 = Object.keys(state.pupilSkip);
    for (const id of ids2.slice(0, Math.max(0, ids2.length - MAX_PUPIL_SKIP))) delete state.pupilSkip[id];
  }
  function told(state, measured2) {
    if (!measured2 && !state.refused.length) return {};
    return { ...state.refused.length ? { refused: [...state.refused] } : {}, ...state.refusedSaid ? { said: state.refusedSaid } : {} };
  }
  var EVER = "2000-01-01T00:00:00.000Z";
  var nameOf = (profile) => {
    const p = obj3(profile);
    const pick = (v) => typeof v === "string" && v.trim() ? v.trim().slice(0, 200) : null;
    return pick(p?.fullName) ?? pick(p?.playerName);
  };
  async function who(ctx, token) {
    let data;
    try {
      data = await query(ctx, "who", token, WHO_QUERY, { timeFrom: EVER });
    } catch (e) {
      if (stopsTheFetch(e)) throw e;
      const p = await query(ctx, "who", token, PROFILE_QUERY);
      return { player: nameOf(obj3(p.me)?.profile), activities: null };
    }
    const me = obj3(data.me);
    const block = obj3(me?.activities);
    const count = typeof block?.totalCount === "number" && Number.isSafeInteger(block.totalCount) && block.totalCount >= 0 ? block.totalCount : null;
    const newest = (Array.isArray(block?.items) ? block.items : []).map(obj3).find((i) => !!i);
    const last2 = count ? when2(newest?.time) : null;
    const placeRaw = obj3(newest?.location)?.name;
    const place = count && typeof placeRaw === "string" && placeRaw.trim() ? placeRaw.trim().slice(0, 200) : null;
    return { player: nameOf(me?.profile), activities: count === null ? null : { count, last: last2, place } };
  }

  // packages/provider-trackman/src/portal.ts
  var JWT = /^[\w-]+\.[\w-]+\.[\w-]*$/;
  var MAX_TOKEN = 16384;
  function liveUntil(token, now) {
    if (typeof token !== "string" || token.length > MAX_TOKEN || !JWT.test(token)) return null;
    const c = claims(token);
    const exp = c?.exp;
    if (typeof exp !== "number" || !Number.isFinite(exp) || exp * 1e3 <= now) return null;
    return exp * 1e3;
  }
  var PORTAL_ORIGIN = "https://portal.trackmangolf.com";
  var PORTAL_URL = `${PORTAL_ORIGIN}/`;
  var PORTAL = {
    origin: PORTAL_ORIGIN,
    hosts: ["api.trackmangolf.com"],
    secFetch: { site: "same-site", mode: "cors", dest: "empty" }
  };

  // packages/provider-trackman/src/latency.ts
  var DEFAULT_LATENCY = {
    default: { median_s: 1, spread_s: 0.4 },
    queries: {
      Activities: { median_s: 1, spread_s: 0.4 },
      CoachActivities: { median_s: 1, spread_s: 0.4 },
      PupilActivities: { median_s: 1, spread_s: 0.4 },
      Pupils: { median_s: 1, spread_s: 0.4 },
      PupilRound: { median_s: 2.5, spread_s: 1 },
      Session: { median_s: 1.4, spread_s: 0.6 },
      Rounds: { median_s: 1, spread_s: 0.4 },
      RoundShots: { median_s: 2.5, spread_s: 1 },
      Who: { median_s: 0.8, spread_s: 0.3 },
      Profile: { median_s: 0.6, spread_s: 0.2 }
    }
  };
  var MAX_S = 60;
  function latencyOf(profile, query2) {
    return profile?.queries[query2] ?? profile?.default ?? DEFAULT_LATENCY.queries[query2] ?? DEFAULT_LATENCY.default;
  }
  function sampleMs(l, random = Math.random) {
    const u1 = Math.min(Math.max(random(), 1e-9), 1 - 1e-9);
    const u2 = random();
    const z2 = Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
    const s = Math.min(Math.max(l.median_s + l.spread_s * z2, 0), l.median_s + 3 * l.spread_s, MAX_S);
    return Math.round(s * 1e3);
  }

  // packages/provider-trackman/src/testing.ts
  function respond(status, body, headers = {}) {
    const text2 = typeof body === "string" ? body : JSON.stringify(body);
    return { status, headers: { get: (n) => headers[n] ?? headers[n.toLowerCase()] ?? null }, text: async () => text2 };
  }
  function fakeToken(sub, extra = {}) {
    const b64 = (s) => base64url(utf8(s));
    return `${b64('{"alg":"none"}')}.${b64(JSON.stringify({ sub, ...extra }))}.sig`;
  }
  var isObj2 = (v) => typeof v === "object" && v !== null && !Array.isArray(v);
  function wait(ms2, signal) {
    return new Promise((done2, fail) => {
      if (signal?.aborted) return fail(new Error("aborted"));
      if (ms2 <= 0) return done2();
      const onAbort = () => {
        clearTimeout(timer);
        fail(new Error("aborted"));
      };
      const timer = setTimeout(() => {
        signal?.removeEventListener("abort", onAbort);
        done2();
      }, ms2);
      signal?.addEventListener("abort", onAbort, { once: true });
    });
  }
  var FakeTrackman = class {
    constructor(now = Date.now) {
      this.now = now;
    }
    now;
    /** Newest first, as Trackman lists them. */
    activities = [];
    /** Each session's node by activity id; missing: an empty one. */
    nodes = /* @__PURE__ */ new Map();
    /** Scorecards, newest first; `holes` only in the RoundShots answer when `shotHoles` has them. */
    scorecards = [];
    shotHoles = /* @__PURE__ */ new Map();
    /**
     * Someone else's activities on the account (spec 1.37.0: a coach's lessons for his pupils), newest first, as
     * `me.students.activities` lists them (`id`, `time`); they belong in `activities` too, which lists them unfiltered.
     * Null: an account without the coach role (`students` null).
     */
    students = null;
    /** How `CoachActivities` is answered otherwise: `error` - with an error instead of data, `refused` - HTTP 400. */
    studentsAnswer;
    /** How `ActivitiesWindow` (spec 1.65.0) is answered otherwise: `refused` - HTTP 400, `unknown` - an error, not run. */
    windowAnswer;
    /**
     * The coach's pupils (spec 1.38.0), as `me.students.search` lists them: `{id, player: {id, fullName, playerName,
     * email}}`. `students` above lists their activities, each with its `player` (`PupilActivities` answers those whole).
     */
    pupils = [];
    /** How `Pupils` is answered otherwise: `refused` - HTTP 400. */
    pupilsAnswer;
    /**
     * A pupil's round activity (`kind` COURSE_PLAY in `students`) names its round as `scorecard: {id}` (spec 1.39.0); the
     * lists give it only to a query that asks for it, and `cardsAnswer` `refused` refuses such a query (HTTP 400).
     */
    cardsAnswer;
    /** The pupils' rounds by their scorecard's id, as a node answers them: the scorecard with its holes and their shots. */
    pupilCards = /* @__PURE__ */ new Map();
    profile = { fullName: "Test Player" };
    tokens = /* @__PURE__ */ new Set();
    requests = [];
    /** At most this many requests are kept in `requests` (the oldest go): a fake inside an app runs for days. */
    keep = Number.POSITIVE_INFINITY;
    /** Refuse a round's shots asked for with their ball and club data, without naming a field. */
    refuseMeasured = false;
    /** Rounds whose shots' ball and club data Trackman can't send: a page with one of them fails as a whole. */
    failMeasured = /* @__PURE__ */ new Set();
    /** Fields of a round shot's measurement this fake doesn't know: a query asking any of them is refused, naming each. */
    refuseFields = [];
    /**
     * Fields a query of any kind may not ask: it is refused as a whole with HTTP 400, naming none (a GraphQL server can
     * turn a field it doesn't know away before it reads the query).
     */
    refuse400 = [];
    /**
     * How an activity type answers a session's query, by `__typename` (spec 1.20.0): `own` - its strokes come only by
     * its own fragment, the shared interface `SessionActivity` answers it without them (Trackman's tests and combines,
     * as far as a client can tell); `noStrokes` - it has none, and a fragment of its own asking for them is refused (a
     * video); `fields` - the fields its strokes' measurement has, a query asking another is refused naming each.
     * Unlisted: the interface answers it whole, as every type before.
     */
    types = /* @__PURE__ */ new Map();
    /** Answer a query with something else (a status, a broken body), once per call. */
    override;
    /** How long each answer takes (ms), by the request; none: at once. */
    delay;
    /**
     * From this moment (ms) every sign-in is refused with 401, as Trackman refuses a key that ran out (spec 1.28.0: a test
     * sign-in handed to a target app runs out at its `expires_at`). None: the keys in `tokens` never run out here.
     */
    expiresAt;
    /** How it waits for `delay` (tests pass a virtual clock's). */
    sleep = wait;
    /**
     * Its answers from data in Trackman's own shapes (a test scenario's `data`, spec/test-mode.md): `activities` and
     * `scorecards` (newest first), `nodes` and `shotHoles` (by id); a coach's view too - `students` (his pupils'
     * activities, newest first, each with its `player`; absent: an account without the coach role), `pupils` (his list of
     * them) and `pupilCards` (each pupil's round by its scorecard's id). Untrusted like any answer: what isn't of the
     * shape is left out, never thrown about; the mapping later reads every value as Trackman's own.
     */
    load(data) {
      const d = isObj2(data) ? data : {};
      const list2 = (v) => Array.isArray(v) ? v.filter(isObj2) : [];
      const byId = (v) => new Map(isObj2(v) ? Object.entries(v) : []);
      this.activities = list2(d.activities);
      this.scorecards = list2(d.scorecards);
      this.nodes = byId(d.nodes);
      this.shotHoles = byId(d.shotHoles);
      this.students = Array.isArray(d.students) ? list2(d.students) : null;
      this.pupils = list2(d.pupils);
      this.pupilCards = new Map(Object.entries(isObj2(d.pupilCards) ? d.pupilCards : {}).filter((e) => isObj2(e[1])));
      return this;
    }
    count(name) {
      return name ? this.requests.filter((r) => r.name === name).length : this.requests.length;
    }
    fetch = async (url, init) => {
      if (url !== GRAPHQL_URL) throw new TypeError(`not Trackman: ${url}`);
      const body = JSON.parse(init.body ?? "{}");
      const name = /query (\w+)/.exec(body.query ?? "")?.[1] ?? "?";
      const token = (init.headers.Authorization ?? "").replace(/^Bearer /, "");
      const req = { name, query: body.query ?? "", variables: body.variables ?? {}, token, at: this.now(), headers: init.headers, credentials: init.credentials };
      this.requests.push(req);
      if (this.requests.length > this.keep) this.requests.splice(0, this.requests.length - this.keep);
      const ms2 = this.delay?.(req) ?? 0;
      if (ms2 > 0) await this.sleep(ms2, init.signal);
      const o = this.override?.(req);
      if (o instanceof Error) throw o;
      if (o) return o;
      if (!this.tokens.has(token)) return respond(401, { errors: [{ message: "Unauthorized" }] });
      if (this.expiresAt !== void 0 && this.now() >= this.expiresAt) return respond(401, { errors: [{ message: "Unauthorized" }] });
      if (this.refuse400.some((f) => new RegExp(`\\b${f}\\b`).test(body.query ?? ""))) {
        return respond(400, { errors: [{ message: "Bad request" }] });
      }
      const v = req.variables;
      const skip = Number(v.skip ?? 0);
      const take = Number(v.take ?? 100);
      const asksCards = /scorecard \{/.test(body.query ?? "");
      const cards = (a) => {
        if (asksCards || !("scorecard" in a)) return a;
        const { scorecard: _, ...rest2 } = a;
        return rest2;
      };
      switch (name) {
        case "ActivitiesWindow":
          if (this.windowAnswer === "refused") return respond(400, { errors: [{ message: "Bad request" }] });
          if (this.windowAnswer === "unknown") return respond(200, { errors: [{ message: "The argument `timeTo` does not exist." }] });
        // falls through: the same list, down from `timeTo`
        case "Activities": {
          const from2 = typeof v.timeFrom === "string" ? Date.parse(v.timeFrom) : -Infinity;
          const to = typeof v.timeTo === "string" ? Date.parse(v.timeTo) : Infinity;
          const all = this.activities.filter((a) => !(Date.parse(String(a.time)) < from2) && !(Date.parse(String(a.time)) > to));
          return respond(200, { data: { me: { activities: { totalCount: all.length, items: all.slice(skip, skip + take) } } } });
        }
        case "CoachActivities": {
          if (this.studentsAnswer === "refused") return respond(400, { errors: [{ message: "Bad request" }] });
          if (this.cardsAnswer === "refused" && asksCards) return respond(400, { errors: [{ message: "Bad request" }] });
          if (this.studentsAnswer === "error") return respond(200, { errors: [{ message: "Not authorized" }], data: { me: { students: null } } });
          if (this.students === null) return respond(200, { data: { me: { students: null } } });
          const from2 = typeof v.timeFrom === "string" ? Date.parse(v.timeFrom) : -Infinity;
          const to = typeof v.timeTo === "string" ? Date.parse(v.timeTo) : Infinity;
          const all = this.students.filter((a) => !(Date.parse(String(a.time)) < from2) && !(Date.parse(String(a.time)) > to)).map(cards);
          return respond(200, { data: { me: { students: { activities: { totalCount: all.length, items: all.slice(skip, skip + take) } } } } });
        }
        case "PupilActivityList":
        case "PupilActivities": {
          if (this.studentsAnswer === "refused") return respond(400, { errors: [{ message: "Bad request" }] });
          if (this.cardsAnswer === "refused" && asksCards) return respond(400, { errors: [{ message: "Bad request" }] });
          if (this.studentsAnswer === "error") return respond(200, { errors: [{ message: "Not authorized" }], data: { me: { students: null } } });
          if (this.students === null) return respond(200, { data: { me: { students: null } } });
          const from2 = typeof v.timeFrom === "string" ? Date.parse(v.timeFrom) : -Infinity;
          const to = typeof v.timeTo === "string" ? Date.parse(v.timeTo) : Infinity;
          const all = this.students.filter((a) => !(Date.parse(String(a.time)) < from2) && !(Date.parse(String(a.time)) > to)).map(cards);
          return respond(200, { data: { me: { students: { activities: { totalCount: all.length, items: all.slice(skip, skip + take) } } } } });
        }
        case "Pupils": {
          if (this.pupilsAnswer === "refused") return respond(400, { errors: [{ message: "Bad request" }] });
          if (this.students === null) return respond(200, { data: { me: { students: null } } });
          return respond(200, { data: { me: { students: { search: { totalCount: this.pupils.length, items: this.pupils.slice(skip, skip + take) } } } } });
        }
        case "Session": {
          if ((body.query ?? "").split("... on ").length > 2) {
            return respond(200, {
              errors: [{ message: "Fields `time` conflict because they return conflicting types `DateTime` and `DateTime!`." }]
            });
          }
          const node = this.nodes.has(String(v.id)) ? this.nodes.get(String(v.id)) : { __typename: "SimulatorSessionActivity", strokes: [] };
          const on = /\.\.\. on (\w+)/.exec(body.query ?? "")?.[1] ?? "";
          const type = isObj2(node) && typeof node.__typename === "string" ? node.__typename : on;
          const t2 = this.types.get(type) ?? {};
          if (on === type) {
            if (t2.noStrokes && /\bstrokes\b/.test(body.query ?? "")) {
              return respond(200, { errors: [{ message: `The field \`strokes\` does not exist on the type \`${type}\`.` }] });
            }
            if (t2.fields) {
              const asked = (/measurement \{([^}]*)\}/.exec(body.query ?? "")?.[1] ?? "").split(/\s+/).filter(Boolean);
              const unknown = asked.filter((f) => !t2.fields?.includes(f));
              if (unknown.length) return respond(200, { errors: unknown.map((f) => ({ message: `The field \`${f}\` does not exist on the type \`StrokeMeasurement\`.` })) });
            }
            return respond(200, { data: { node } });
          }
          if (on === "SessionActivity" && !t2.own && !t2.noStrokes) return respond(200, { data: { node } });
          return respond(200, { data: { node: { __typename: type } } });
        }
        case "Rounds":
          return respond(200, { data: { me: { scorecards: this.scorecards.slice(skip, skip + take) } } });
        case "PupilRound": {
          if (this.refuseMeasured && (body.query ?? "").includes("ballSpeed")) {
            return respond(200, { errors: [{ message: "Unexpected Execution Error" }] });
          }
          const unknown = this.refuseFields.filter((f) => new RegExp(`\\b${f}\\b`).test(body.query ?? ""));
          if (unknown.length) {
            return respond(200, { errors: unknown.map((f) => ({ message: `The field \`${f}\` does not exist on the type \`ShotMeasurement\`.` })) });
          }
          const node = this.pupilCards.get(String(v.id));
          return respond(200, { data: { node: node ? { __typename: "Scorecard", ...node } : null } });
        }
        case "RoundShots":
          if (this.refuseMeasured && (body.query ?? "").includes("ballSpeed")) {
            return respond(200, { errors: [{ message: "Unexpected Execution Error" }] });
          }
          if ((body.query ?? "").includes("ballSpeed") && this.scorecards.slice(skip, skip + take).some((sc) => this.failMeasured.has(String(sc.id)))) {
            return respond(200, { data: { me: null }, errors: [{ message: "Unexpected Execution Error" }, { message: "Unexpected Execution Error" }] });
          }
          {
            const unknown = this.refuseFields.filter((f) => new RegExp(`\\b${f}\\b`).test(body.query ?? ""));
            if (unknown.length) {
              return respond(200, { errors: unknown.map((f) => ({ message: `The field \`${f}\` does not exist on the type \`ShotMeasurement\`.` })) });
            }
          }
          return respond(200, {
            data: {
              me: {
                scorecards: this.scorecards.slice(skip, skip + take).map((sc) => ({
                  id: sc.id,
                  startedAt: sc.startedAt,
                  createdAt: sc.createdAt,
                  holes: this.shotHoles.has(String(sc.id)) ? this.shotHoles.get(String(sc.id)) : []
                }))
              }
            }
          });
        case "Who":
          return respond(200, {
            data: { me: { profile: this.profile, activities: { totalCount: this.activities.length, items: this.activities.slice(0, 1) } } }
          });
        case "Profile":
          return respond(200, { data: { me: { profile: this.profile } } });
        default:
          return respond(400, { errors: [{ message: "Unknown query" }] });
      }
    };
  };

  // packages/provider-trackman/src/replay.ts
  var TEST_NOTICE = "Test mode: made-up data from a test scenario of the connected app. Nothing here comes from Trackman.";
  var KEEP_REQUESTS = 1e3;
  var NotTrackmanScenario = class extends Error {
    name = "NotTrackmanScenario";
  };
  function replay(scenario, opts = {}) {
    if (scenario.provider !== "trackman") throw new NotTrackmanScenario(`Not a Trackman scenario: ${scenario.provider}`);
    const fake = new FakeTrackman(opts.now).load(scenario.data);
    fake.profile = scenario.profile;
    fake.keep = KEEP_REQUESTS;
    const credential = fakeToken(scenario.subject);
    fake.tokens.add(credential);
    const random = opts.random ?? Math.random;
    fake.delay = (req) => sampleMs(latencyOf(scenario.latency, req.name), random);
    if (opts.sleep) fake.sleep = opts.sleep;
    if (opts.signinUntil !== void 0) fake.expiresAt = opts.signinUntil;
    const state = freshState();
    const via = (ctx) => withFetch(ctx, fake.fetch);
    return {
      id: "trackman",
      name: "Trackman",
      notice: TEST_NOTICE,
      test: true,
      can: ["older_rounds", "sessions_again", "others", "pupils", "pupil_rounds", "delivery", "thin", "pupils_list", "impact"],
      credential,
      scenario,
      fake,
      subject: (token) => subjectOf(token),
      fetch: (plan, token, ctx) => fetchForPlan(plan, token, via(ctx), state),
      who: (ctx, token) => who(via(ctx), token)
    };
  }

  // packages/provider-trackman/src/testMode.ts
  var MemoryBlobs = class {
    data = /* @__PURE__ */ new Map();
    async get(name) {
      return this.data.get(name) ?? null;
    }
    async set(name, text2) {
      this.data.set(name, text2);
    }
    async remove(name) {
      this.data.delete(name);
    }
  };
  var INDEX = "glmsync/companion/tests";
  var blobName = (key) => `glmsync-test-${key.replace(/[^A-Za-z0-9_-]/g, "_")}.json`;
  function readIndex(v) {
    if (!Array.isArray(v)) return [];
    return v.filter(
      (m) => !!m && typeof m === "object" && typeof m.key === "string" && typeof m.name === "string" && typeof m.subject === "string" && typeof m.valid_until === "string" && typeof m.at === "number" && (m.player === null || typeof m.player === "string") && (m.signin_until === void 0 || instantMs(m.signin_until) !== null)
    );
  }
  var Tests = class {
    constructor(storage2, blobs, opts = {}) {
      this.storage = storage2;
      this.blobs = blobs;
      this.opts = opts;
      this.now = opts.now ?? Date.now;
    }
    storage;
    blobs;
    opts;
    items = [];
    /** The playback of each test, made once per runtime: it keeps the history's list between chunks. */
    playing = /* @__PURE__ */ new Map();
    listeners = /* @__PURE__ */ new Set();
    now;
    subscribe(fn) {
      this.listeners.add(fn);
      return () => {
        this.listeners.delete(fn);
      };
    }
    tell() {
      for (const fn of this.listeners) {
        try {
          fn();
        } catch {
        }
      }
    }
    over(m, now = this.now()) {
      const until = instantMs(m.valid_until);
      return until === null || now >= until;
    }
    /** Read what this device keeps; a test that is over goes (with its file). Never throws. */
    async load() {
      let index = [];
      try {
        index = readIndex(await readJson(this.storage, this.opts.index ?? INDEX));
      } catch {
        index = [];
      }
      this.items = index;
      for (const m of index.filter((x) => this.over(x))) await this.end(m.key);
      this.tell();
    }
    /** The pairing's test, while it lasts. */
    of(key) {
      const m = this.items.find((x) => x.key === key);
      return m && !this.over(m) ? m : null;
    }
    list() {
      return this.items.filter((m) => !this.over(m));
    }
    replayOf(scenario, signinUntil) {
      const until = signinUntil === void 0 ? null : instantMs(signinUntil);
      return replay(scenario, { now: this.now, ...this.opts.sleep ? { sleep: this.opts.sleep } : {}, ...until !== null ? { signinUntil: until } : {} });
    }
    /**
     * The playback for the pairing's test, or null when it has none - or none any more: over, its file gone or no
     * longer a scenario (then the test ends here, and the pairing goes on as without one). Never throws.
     */
    async provider(key) {
      const m = this.items.find((x) => x.key === key);
      if (!m) return null;
      if (this.over(m)) {
        await this.end(key);
        return null;
      }
      const cached = this.playing.get(key);
      if (cached) return cached;
      let text2 = null;
      try {
        text2 = await this.blobs.get(blobName(key));
      } catch {
        text2 = null;
      }
      let read = null;
      try {
        read = text2 === null ? null : readTestScenario(JSON.parse(text2), new Date(this.now()).toISOString());
      } catch {
        read = null;
      }
      if (!read?.ok || read.scenario.subject !== m.subject || read.scenario.provider !== "trackman") {
        await this.end(key);
        return null;
      }
      const r = this.replayOf(read.scenario, m.signin_until);
      this.playing.set(key, r);
      return r;
    }
    /**
     * The tester said yes: the pairing syncs from the scenario from now on. The file first, then the listing: a
     * listing without its file is never kept (`provider` ends it). Throws when the phone won't keep it.
     */
    async start(key, scenario, player, signinUntil) {
      if (signinUntil !== void 0 && instantMs(signinUntil) === null) throw new TypeError("Not a time: signinUntil");
      const r = this.replayOf(scenario, signinUntil);
      await this.blobs.set(blobName(key), JSON.stringify(scenario));
      const m = { key, name: scenario.name, subject: scenario.subject, player, valid_until: scenario.valid_until, at: this.now(), ...signinUntil !== void 0 ? { signin_until: signinUntil } : {} };
      this.items = [...this.items.filter((x) => x.key !== key), m];
      try {
        await this.writeIndex();
      } catch (e) {
        this.items = this.items.filter((x) => x.key !== key);
        await this.blobs.remove(blobName(key)).catch(() => void 0);
        throw e;
      }
      this.playing.set(key, r);
      this.tell();
      return m;
    }
    /**
     * A later handover renewed the test sign-in (spec 1.28.0): it runs out at `until` now, and the playback answers again
     * until then. false: the pairing has no test that lasts. Throws when storage won't keep it (then nothing changed).
     */
    async renewSignin(key, until) {
      const ms2 = instantMs(until);
      if (ms2 === null) throw new TypeError("Not a time: until");
      return this.setSignin(key, until, ms2);
    }
    /** The made-up Trackman refused the test sign-in (it ran out under way): it counts as run out from now. Never throws. */
    async expireSignin(key) {
      const now = this.now();
      await this.setSignin(key, new Date(now).toISOString(), now).catch(() => false);
    }
    async setSignin(key, until, ms2) {
      const m = this.of(key);
      if (!m) return false;
      const before = this.items;
      this.items = this.items.map((x) => x.key === key ? { ...x, signin_until: until } : x);
      try {
        await this.writeIndex();
      } catch (e) {
        this.items = before;
        throw e;
      }
      const r = this.playing.get(key);
      if (r) r.fake.expiresAt = ms2;
      this.tell();
      return true;
    }
    /** The test ends (the tester signed out of it, the pairing ended, it is over): listing, playback and file go. */
    async end(key) {
      const had = this.items.some((x) => x.key === key);
      this.items = this.items.filter((x) => x.key !== key);
      this.playing.delete(key);
      if (had) {
        try {
          await this.writeIndex();
        } catch {
        }
      }
      try {
        await this.blobs.remove(blobName(key));
      } catch {
      }
      if (had) this.tell();
    }
    async writeIndex() {
      await this.storage.set(this.opts.index ?? INDEX, JSON.stringify(this.items));
    }
  };

  // packages/provider-trackman/src/index.ts
  var UNOFFICIAL = "Unofficial. Golf Stats Sync is not affiliated with, endorsed by or supported by Trackman. It reads your own account with your own sign-in, the way Trackman’s web portal does.";
  function trackman() {
    const state = freshState();
    return {
      id: "trackman",
      name: "Trackman",
      notice: UNOFFICIAL,
      webPortal: PORTAL,
      // The whole history (spec 1.20.0): the older scorecards a few pages at a time, and known sessions once more; someone
      // else's activities left out and checked (1.37.0); a coach's pupils' sessions apart (1.38.0), their rounds too (1.39.0);
      // a shot's club delivery asked (1.41.0), so known sessions may be asked once more for it (1.42.0); a thinned history,
      // the sessions before a target's line fetched only as it picks them (1.45.0); a coach's pupils listed whole, their
      // sessions only as the target names them (1.46.0); where the ball met the face asked (1.61.0), so known sessions may
      // be asked once more for it (1.64.0).
      can: ["older_rounds", "sessions_again", "others", "pupils", "pupil_rounds", "delivery", "thin", "pupils_list", "impact"],
      subject: (token) => subjectOf(token),
      fetch: (plan, token, ctx) => fetchForPlan(plan, token, ctx, state),
      who
    };
  }

  // packages/browser/src/providers.ts
  function trackmanBrowser() {
    const p = trackman();
    return {
      ...p,
      who: (ctx, token) => p.who(ctx, token),
      until: (token, now) => liveUntil(token, now),
      // Its claims (whose account it was, when it ran out), the signature cut off.
      refused: (token) => {
        const [head, body] = token.split(".");
        return `${head ?? ""}.${body ?? ""}.`;
      },
      portal: PORTAL_URL,
      service: "Trackman"
    };
  }

  // packages/browser/src/testInput.ts
  function readTestInput(typed) {
    if (typeof typed !== "string") return null;
    const s = typed.trim();
    if (/^glmsync:/i.test(s)) {
      const r = parseLink(s);
      if (!r.ok || r.action !== "test") return null;
      return r.target ? { code: r.code, target: r.target } : { code: r.code };
    }
    const code = s.replace(/\s+/g, "");
    return TEST_CODE.test(code) ? { code } : null;
  }

  // packages/browser/src/client.ts
  function lastOutdated(last2, version) {
    return last2?.status === "outdated" && (!last2.version || !version || last2.version === version);
  }
  var KEY3 = "glmsync/key/";
  var CONFIRMED = "glmsync/confirmed/";
  var REJECTED = "glmsync/rejected/";
  var WHO = "glmsync/who/";
  var PLAYER = "glmsync/player/";
  var TEST_ASKING_BLOB = "glmsync-test-asking.json";
  var BACKFILL_STEP_MS = 6e4;
  var BACKFILL_GAP_MS = 5e3;
  var BACKFILL_RETRY_MS = 15 * 6e4;
  var MAX_FAREWELLS = 5;
  async function readList(s, key) {
    try {
      const raw = await s.get(key);
      const v = raw === null ? [] : JSON.parse(raw);
      return Array.isArray(v) ? v : [];
    } catch {
      return [];
    }
  }
  var hostOf = (base) => {
    try {
      return new URL(base).host;
    } catch {
      return base;
    }
  };
  function pairingId(base, scope) {
    const of = scope ? `glmsync-pairing|${scope}|` : "glmsync-pairing|";
    return base64url(sha256(utf8(`${of}${base.replace(/\/+$/, "")}`))).slice(0, 16);
  }
  function keysOf(scope) {
    const at = (k) => scope ? `glmsync/${scope}/${k}` : `glmsync/${k}`;
    return { pairings: at("pairings"), entries: at("entries"), ended: at("ended"), tests: at("tests"), testAsking: at("test-asking"), testAskingBlob: scope ? `glmsync-${scope}-test-asking.json` : TEST_ASKING_BLOB };
  }
  var BrowserClient = class {
    constructor(opts) {
      this.opts = opts;
      this.now = opts.now ?? Date.now;
      this.provider = opts.provider ?? trackmanBrowser();
      this.k = keysOf(opts.scope);
      this.guard = new Guard({
        storage: opts.storage,
        now: this.now,
        ...opts.sleep ? { sleep: opts.sleep } : {},
        ...opts.random ? { random: opts.random } : {}
      });
      this.blobs = opts.blobs ?? new MemoryBlobs();
      this.tests = new Tests(opts.storage, this.blobs, { now: this.now, index: this.k.tests, ...opts.sleep ? { sleep: opts.sleep } : {} });
    }
    opts;
    guard;
    provider;
    k;
    /** Test mode's scenarios, per pairing (spec/test-mode.md). */
    tests;
    blobs;
    testsLoaded = null;
    now;
    queue = Promise.resolve();
    /** Pairings a sync runs for right now (in memory: a run ends with the background that ran it). */
    active = /* @__PURE__ */ new Set();
    /** A pairing's id in this client (its scope's). */
    pid(base) {
      return pairingId(base, this.opts.scope);
    }
    /** The tests kept here, read once per runtime (a test that is over goes then). */
    async testsReady() {
      this.testsLoaded ??= this.tests.load();
      await this.testsLoaded;
    }
    /** The ids of the pairings in test mode now. */
    async testing() {
      await this.testsReady();
      return new Set(this.tests.list().map((m) => m.key));
    }
    /** One at a time: whatever comes in while something runs waits its turn. */
    serial(fn) {
      const next = this.queue.then(fn, fn);
      this.queue = next.catch(() => void 0);
      return next;
    }
    // -------------------------------------------------------------------------
    // What is kept
    // -------------------------------------------------------------------------
    async pairings() {
      return readList(this.opts.vault, this.k.pairings);
    }
    async entries() {
      return readList(this.opts.storage, this.k.entries);
    }
    async saveEntries(list2) {
      await this.opts.storage.set(this.k.entries, JSON.stringify(list2));
    }
    async update(id, change) {
      const list2 = await this.entries();
      await this.saveEntries(list2.map((e) => e.id === id ? change(e) : e));
    }
    async key() {
      try {
        const raw = await this.opts.vault.get(KEY3 + this.provider.id);
        const v = raw ? JSON.parse(raw) : null;
        if (!v || typeof v.token !== "string" || !v.token) return null;
        return { token: v.token, at: String(v.at ?? ""), refused: v.refused === true, ...typeof v.hash === "string" ? { hash: v.hash } : {} };
      } catch {
        return null;
      }
    }
    async accounts(prefix) {
      return readList(this.opts.storage, prefix + this.provider.id);
    }
    async addAccount(prefix, account) {
      const list2 = (await this.accounts(prefix)).filter((a) => a !== account);
      await this.opts.storage.set(prefix + this.provider.id, JSON.stringify([...list2, account].slice(-20)));
    }
    async farewell(f) {
      const list2 = await readList(this.opts.storage, this.k.ended);
      await this.opts.storage.set(this.k.ended, JSON.stringify([...list2, f].slice(-MAX_FAREWELLS)));
    }
    /** Drop a pairing here (the target already ended it, or the player did). */
    async forget(id) {
      await this.opts.vault.set(this.k.pairings, JSON.stringify((await this.pairings()).filter((p) => this.pid(p.base) !== id)));
      await this.saveEntries((await this.entries()).filter((e) => e.id !== id));
      await this.testsReady();
      await this.tests.end(id);
      if ((await this.asking())?.id === id) await this.dropAsking();
    }
    // -------------------------------------------------------------------------
    // The key
    // -------------------------------------------------------------------------
    refs(subject, pairings) {
      return new Map(pairings.map((p) => [this.pid(p.base), accountRefOf(p.account_salt, this.provider.id, subject)]));
    }
    async keyState() {
      const key = await this.key();
      if (!key) return { state: "none" };
      const subject = this.provider.subject(key.token);
      const live = this.provider.until(key.token, this.now());
      if (!subject || live === null || key.refused) return { state: "expired", until: null };
      const until = Number.isFinite(live) ? live : null;
      const account = guardAccount(this.provider.id, subject);
      const testing = await this.testing();
      const [pairings, entries] = [await this.pairings(), (await this.entries()).filter((e) => !testing.has(e.id))];
      const refs = this.refs(subject, pairings);
      const known = entries.filter((e) => e.account_ref);
      if (known.some((e) => refs.get(e.id) === e.account_ref)) return { state: "ready", until };
      if (known.length && known.length === entries.length) return { state: "other", until };
      if ((await this.accounts(CONFIRMED)).includes(account)) return { state: "ready", until };
      let who2 = null;
      let error;
      try {
        const raw = await this.opts.storage.get(WHO + this.provider.id);
        const stored = raw ? JSON.parse(raw) : null;
        if (stored?.account === account) {
          who2 = stored.who ?? null;
          error = stored.error;
        }
      } catch {
      }
      return error ? { state: "confirm", until, who: who2, error } : { state: "confirm", until, who: who2 };
    }
    /**
     * The provider refused this key: keep only what tells whose it was and when it ran out (no
     * signature, so it opens nothing), and a fingerprint, so the same key from the portal again is
     * not tried again.
     */
    async markRefused(token, now = this.now()) {
      const at = new Date(now).toISOString();
      await this.opts.vault.set(KEY3 + this.provider.id, JSON.stringify({ token: this.provider.refused(token), at, refused: true, hash: fingerprint(token) }));
    }
    /**
     * When a key's running out is told to a target: its end, or - for a sign-in that doesn't say (FSX Live) - when the
     * provider refused it, so a later sign-in that is refused again is told again.
     */
    endOf(token, refusedAt) {
      const u = this.provider.until(token, 0);
      if (u !== null && Number.isFinite(u)) return u;
      const at = Date.parse(refusedAt);
      return Number.isFinite(at) ? at : 0;
    }
    /** The name "Is this you?" showed, kept for the account the player said was theirs (nothing else of it). */
    async keepPlayer(account) {
      try {
        const raw = await this.opts.storage.get(WHO + this.provider.id);
        const stored = raw ? JSON.parse(raw) : null;
        const player = stored?.account === account ? stored.who?.player : null;
        if (typeof player === "string" && player) await this.opts.storage.set(PLAYER + this.provider.id, JSON.stringify({ account, player }));
      } catch {
      }
    }
    /** The kept name, only while the key is that very account's. */
    async player(subject) {
      if (!subject) return null;
      try {
        const raw = await this.opts.storage.get(PLAYER + this.provider.id);
        const kept = raw ? JSON.parse(raw) : null;
        return kept && kept.account === guardAccount(this.provider.id, subject) && typeof kept.player === "string" ? kept.player : null;
      } catch {
        return null;
      }
    }
    /** "Is this you?": the account's name, its number of activities and the newest - through the guard. */
    async askWho(token, subject) {
      const account = guardAccount(this.provider.id, subject);
      let stored;
      try {
        await this.guard.beginRun(account);
        const ctx = providerContext({ guard: this.guard, account, reason: "connect", now: this.now, ...this.opts.fetch ? { fetch: this.opts.fetch } : {} });
        stored = { account, who: await this.provider.who(ctx, token) };
      } catch (e) {
        if (e instanceof ProviderAuthError) {
          await this.markRefused(token);
          throw e;
        }
        stored = { account, error: e instanceof GuardLimitError ? "guard" : "unavailable" };
      }
      await this.opts.storage.set(WHO + this.provider.id, JSON.stringify(stored));
    }
    /**
     * A key from the portal (the extension's content script) or pasted (the web app). The same key
     * again changes nothing and asks nobody - the portal hands it over on every page it loads.
     */
    setKey(token) {
      return this.serial(async () => {
        const t2 = typeof token === "string" ? token.trim() : "";
        const subject = this.provider.subject(t2);
        if (!subject) return { ok: false, error: "invalid" };
        if (this.provider.until(t2, this.now()) === null) return { ok: false, error: "expired" };
        const account = guardAccount(this.provider.id, subject);
        if ((await this.accounts(REJECTED)).includes(account)) return { ok: false, error: "rejected" };
        const had = await this.key();
        const open = !Number.isFinite(this.provider.until(t2, this.now()) ?? 0);
        if (had?.refused && had.hash === fingerprint(t2) && !open) return { ok: false, error: "expired" };
        if (had?.token === t2 && !had.refused) {
          const s2 = await this.keyState();
          return { ok: true, changed: false, ready: s2.state === "ready", asking: false };
        }
        const before = had ? this.provider.subject(had.token) : null;
        const wasAsking = (await this.keyState()).state === "confirm";
        await this.opts.vault.set(KEY3 + this.provider.id, JSON.stringify({ token: t2, at: new Date(this.now()).toISOString() }));
        let s = await this.keyState();
        if (s.state === "confirm" && (before !== subject || !s.who)) {
          try {
            await this.askWho(t2, subject);
          } catch (e) {
            if (e instanceof ProviderAuthError) return { ok: false, error: "expired" };
            throw e;
          }
          s = await this.keyState();
        }
        const asking2 = s.state === "confirm" && (!wasAsking || before !== subject);
        return { ok: true, changed: true, ready: s.state === "ready", asking: asking2 };
      });
    }
    /** Ask "Is this you?" again (it couldn't be asked before). */
    retryWho() {
      return this.serial(async () => {
        const key = await this.key();
        const subject = key ? this.provider.subject(key.token) : null;
        if (key && subject && (await this.keyState()).state === "confirm") {
          try {
            await this.askWho(key.token, subject);
          } catch (e) {
            if (!(e instanceof ProviderAuthError)) throw e;
          }
        }
        return this.keyState();
      });
    }
    /**
     * The player's answer to "Is this you?". Yes: syncs may run (start one with `connect`). No: the
     * key is dropped, and keys of that account are refused until the player says otherwise.
     */
    confirm(yes) {
      return this.serial(async () => {
        const key = await this.key();
        const subject = key ? this.provider.subject(key.token) : null;
        if (!key || !subject) return this.keyState();
        const account = guardAccount(this.provider.id, subject);
        if (yes) {
          await this.addAccount(CONFIRMED, account);
          await this.keepPlayer(account);
        } else {
          await this.addAccount(REJECTED, account);
          await this.opts.vault.remove(KEY3 + this.provider.id);
        }
        await this.opts.storage.remove(WHO + this.provider.id);
        return this.keyState();
      });
    }
    /** Accounts the player said weren't theirs may be offered again (they signed in to the right one). */
    forgetRejected() {
      return this.serial(() => this.opts.storage.remove(REJECTED + this.provider.id));
    }
    /** Forget the key here (signing out of this client; the portal's own sign-in is untouched). */
    dropKey() {
      return this.serial(() => this.opts.vault.remove(KEY3 + this.provider.id));
    }
    // -------------------------------------------------------------------------
    // Pairing
    // -------------------------------------------------------------------------
    /**
     * The pairing page's fragment, read strictly (spec/deep-links.md); null when it isn't one. `kind` (1.10.0): `hcp` for
     * a handicap target (the extension's `HcpClient` pairs it), left out for launch monitor data.
     */
    static readFragment(fragment) {
      const r = parsePairFragment(fragment);
      if (!r.ok || r.action !== "pair") return null;
      return { target: r.target, code: r.code, ...r.provider ? { provider: r.provider } : {}, ...r.kind === "hcp" || r.kind === "pro" ? { kind: r.kind } : {} };
    }
    /** POST /pair with the code; pairing the same target again replaces the old pairing (and ends its token). */
    offerPairing(offer) {
      return this.serial(async () => {
        const provider = offer.provider ?? this.provider.id;
        if (provider !== this.provider.id) return { ok: false, error: "provider" };
        let pairing;
        try {
          pairing = await pair2({
            target: offer.target,
            code: offer.code,
            provider,
            client: { kind: this.opts.kind, name: this.opts.name, version: this.opts.version },
            ...this.opts.fetch ? { fetch: this.opts.fetch } : {},
            now: this.now
          });
        } catch (e) {
          if (!(e instanceof TargetError)) throw e;
          const map = {
            bad_request: "link",
            code_invalid: "code",
            provider_unknown: "provider",
            rate_limited: "rate_limited",
            unreachable: "unreachable",
            unavailable: "unreachable",
            bad_answer: "answer"
          };
          return { ok: false, error: map[e.code] ?? "refused" };
        }
        const id = this.pid(pairing.base);
        const old = (await this.pairings()).find((p) => this.pid(p.base) === id);
        if (old) {
          await new HttpTarget(old, this.targetOpts()).revoke().catch(() => void 0);
        }
        await this.opts.vault.set(this.k.pairings, JSON.stringify([...(await this.pairings()).filter((p) => this.pid(p.base) !== id), pairing]));
        const entry2 = {
          id,
          base: pairing.base,
          name: pairing.target.name,
          provider,
          paired_at: pairing.paired_at,
          named_at: this.now(),
          ...pairing.account_ref ? { account_ref: pairing.account_ref } : {}
        };
        await this.saveEntries([...(await this.entries()).filter((e) => e.id !== id), entry2]);
        const back = pairing.target.return_prefixes?.length ? { return_prefixes: pairing.target.return_prefixes } : {};
        return { ok: true, id, name: pairing.target.name, replaced: !!old, ...back };
      });
    }
    /** The player ends a pairing here: the target is told (its token revoked), whatever it answers. */
    removePairing(id) {
      return this.serial(async () => {
        const p = (await this.pairings()).find((x) => this.pid(x.base) === id);
        if (p) await new HttpTarget(p, this.targetOpts()).revoke().catch(() => void 0);
        await this.forget(id);
      });
    }
    targetOpts() {
      return { ...this.opts.fetch ? { fetch: this.opts.fetch } : {}, now: this.now };
    }
    // -------------------------------------------------------------------------
    // Syncs
    // -------------------------------------------------------------------------
    /**
     * Ask each target's plan (or one target's: `only`), and sync where it says so. `backfill` asks
     * only targets whose older history isn't done and whose next chunk is due by now.
     */
    run(reason, only, cause) {
      return this.serial(async () => {
        const report = { outcomes: [] };
        const pairings = (await this.pairings()).filter((p) => !only || this.pid(p.base) === only);
        for (const p of pairings) {
          const id = this.pid(p.base);
          const entry2 = (await this.entries()).find((e) => e.id === id);
          if (!entry2) continue;
          report.outcomes.push({ id, name: entry2.name, outcome: await this.runOne(p, entry2, reason, cause) });
          await this.lookAtName(p);
        }
        return report;
      });
    }
    /**
     * The target's name (spec 1.35.0): a bare status once a day (it tells the target nothing and takes no lease), so a
     * target that was renamed shows by its new name. One that fails changes nothing: the next run looks again.
     */
    async lookAtName(p) {
      const id = this.pid(p.base);
      const entry2 = (await this.entries()).find((e) => e.id === id);
      if (!entry2 || !nameDue(entry2.named_at, this.now())) return;
      try {
        await this.tookName(id, await new HttpTarget(p, this.targetOpts()).status());
      } catch {
      }
    }
    /** What a status said of the target's name (from every status answer), kept with its entry and its pairing. */
    async tookName(id, st) {
      const name = st.target.name;
      try {
        const list2 = await this.pairings();
        if (list2.some((p) => this.pid(p.base) === id && p.target.name !== name)) {
          await this.opts.vault.set(this.k.pairings, JSON.stringify(list2.map((p) => this.pid(p.base) === id ? { ...p, target: { ...p.target, name } } : p)));
        }
        await this.update(id, (e) => ({ ...e, name, named_at: this.now() }));
      } catch {
      }
    }
    /** Where a pairing's older history stands here: done, or when its next chunk may be asked (ms); null: no pairing. */
    async historyOf(id) {
      const e = (await this.entries()).find((x) => x.id === id);
      if (!e) return null;
      const done2 = e.history?.done === true;
      return done2 || e.history?.next_at === void 0 ? { done: done2 } : { done: done2, next_at: e.history.next_at };
    }
    async runOne(p, entry2, reason, cause) {
      const now = this.now();
      if (!ledMayAsk(entry2.asks, reason, cause)) return { status: "skipped", why: "target" };
      if (reason === "backfill" && !cause && (entry2.history?.done || (entry2.history?.next_at ?? 0) > now)) return { status: "skipped", why: "history" };
      const test2 = await this.testOf(entry2.id);
      if (test2) return this.runTest(p, entry2, reason, test2, cause);
      const key = await this.key();
      const state = await this.keyState();
      if (state.state === "expired" && key) return this.tellExpired(p, entry2, key, reason);
      if (state.state !== "ready" || !key) {
        if (reason !== "backfill") {
          const gone = await this.tellSignIn(p, entry2, reason, state.state);
          if (gone) return gone;
        }
        return { status: "skipped", why: state.state };
      }
      this.active.add(entry2.id);
      try {
        const outcome = await sync({
          target: new HttpTarget(p, this.targetOpts()),
          provider: this.provider,
          credential: key.token,
          reason,
          client: this.opts.kind,
          signin: "ready",
          guard: this.guard,
          ...this.opts.fetch ? { fetch: this.opts.fetch } : {},
          ...this.opts.sleep ? { sleep: this.opts.sleep } : {},
          now: this.now,
          generator: { name: this.opts.name, version: this.opts.version },
          ...cause ? { cause } : {}
        });
        await this.record(p, entry2, reason, outcome, key.token);
        if (outcome.status === "other_account") await this.tellSignIn(p, entry2, reason, "other");
        return outcome;
      } finally {
        this.active.delete(entry2.id);
      }
    }
    /** The pairing's test, while it lasts: the scenario played back (null: none, or none any more). */
    async testOf(id) {
      await this.testsReady();
      const r = await this.tests.provider(id);
      return r && r.id === this.provider.id ? r : null;
    }
    /**
     * A sync of a pairing in test mode: exactly what a sync with Trackman runs (the plan first, the guard, the chunks),
     * with the scenario's made-up Trackman answering and its made-up sign-in; every batch says `test: true`.
     */
    async runTest(p, entry2, reason, test2, cause) {
      this.active.add(entry2.id);
      try {
        const outcome = await sync({
          target: new HttpTarget(p, this.targetOpts()),
          provider: test2,
          credential: test2.credential,
          reason,
          client: this.opts.kind,
          signin: "ready",
          guard: this.guard,
          ...this.opts.fetch ? { fetch: this.opts.fetch } : {},
          ...this.opts.sleep ? { sleep: this.opts.sleep } : {},
          now: this.now,
          generator: { name: this.opts.name, version: this.opts.version },
          ...cause ? { cause } : {}
        });
        await this.record(p, entry2, reason, outcome, test2.credential, true);
        return outcome;
      } finally {
        this.active.delete(entry2.id);
      }
    }
    /**
     * GET /status with the client's sign-in (spec 1.5.0): a target hears where it stands without a plan, so no
     * lease is taken. Also how a client that can't fetch notices the player ended the connection in the app.
     * Answers the outcome when the pairing is gone, else null (a target that can't be reached is asked again later).
     */
    async tellSignIn(p, entry2, reason, signin2) {
      try {
        const st = await new HttpTarget(p, this.targetOpts()).status(signin2);
        if (!st.connected) {
          await this.record(p, entry2, reason, { status: "disconnected" }, "");
          return { status: "disconnected" };
        }
        await this.tookName(entry2.id, st);
      } catch (e) {
        if (e instanceof TargetError && e.code === "token_invalid") {
          await this.record(p, entry2, reason, { status: "failed", error: e }, "");
          return { status: "failed", error: e };
        }
      }
      return null;
    }
    /**
     * Every target hears where the sign-in stands now, when it can't fetch with it (the player hasn't answered
     * "Is this you?", said no, or signed in with another account). With a sign-in that can fetch, the sync that
     * follows tells it with its plan.
     */
    report() {
      return this.serial(async () => {
        const state = await this.keyState();
        if (state.state === "ready") return;
        const testing = await this.testing();
        for (const p of await this.pairings()) {
          if (testing.has(this.pid(p.base))) continue;
          const entry2 = (await this.entries()).find((e) => e.id === this.pid(p.base));
          if (entry2) await this.tellSignIn(p, entry2, "timer", state.state);
        }
      });
    }
    /**
     * When the guard lets the next request to the provider go, if it holds for longer than its pauses between
     * requests (an hour's or a day's requests used up, or backing off after errors); else null.
     */
    async guardHold() {
      const key = await this.key();
      const subject = key ? this.provider.subject(key.token) : null;
      try {
        const c = await this.guard.check(guardAccount(this.provider.id, subject));
        if (c.ok || c.until === null) return null;
        return c.reasons.some((r) => r === "backoff" || r === "per_hour" || r === "per_day") ? c.until : null;
      } catch {
        return null;
      }
    }
    async record(p, entry2, reason, outcome, token, test2 = false) {
      const id = entry2.id;
      const now = this.now();
      const at = new Date(now).toISOString();
      if (outcome.status === "disconnected" || outcome.status === "failed" && outcome.error instanceof TargetError && outcome.error.code === "token_invalid") {
        await this.forget(id);
        await this.farewell({ name: entry2.name, at, why: outcome.status === "disconnected" ? "disconnected" : "revoked" });
        if (outcome.status === "disconnected" && !(await this.pairings()).length) await this.opts.vault.remove(KEY3 + this.provider.id);
        return;
      }
      if (outcome.status === "not_due" && outcome.plan.outdated) {
        const told2 = { at, reason, status: "outdated", version: this.opts.version };
        return this.update(id, (e) => {
          const next = { ...e, last: told2, ...outcome.plan.account_ref ? { account_ref: outcome.plan.account_ref } : {} };
          delete next.aside;
          return next;
        });
      }
      const last2 = { at, reason, status: outcome.status };
      const history2 = { ...entry2.history };
      const asks = outcome.status === "not_due" || outcome.status === "busy" ? outcome.plan.asks : outcome.status === "synced" ? outcome.asks : entry2.asks;
      const withAsks = (e) => {
        if (asks) return { ...e, asks };
        const { asks: _gone, ...rest2 } = e;
        return rest2;
      };
      let accountRef = entry2.account_ref;
      let other = false;
      let toldExpired = entry2.told_expired;
      switch (outcome.status) {
        case "not_due":
        case "busy":
          if (outcome.plan.account_ref) accountRef = outcome.plan.account_ref;
          if (outcome.plan.history?.done !== void 0) history2.done = outcome.plan.history.done;
          gapsOnly(history2, outcome.plan.history?.older);
          if (reason === "backfill") {
            if (outcome.plan.history?.done) history2.done = true;
            history2.next_at = now + Math.max(BACKFILL_GAP_MS, (outcome.plan.wait_s ?? BACKFILL_STEP_MS / 1e3) * 1e3);
          }
          if (outcome.status === "busy" && outcome.plan.holder) last2.holder = outcome.plan.holder;
          if (entry2.last && entry2.last.status === "synced") {
            const aside = outcome.status === "busy" ? { at, ...last2.holder ? { holder: last2.holder } : {} } : entry2.aside;
            return this.update(id, (e) => {
              const next = withAsks({ ...e, ...accountRef ? { account_ref: accountRef } : {}, history: history2 });
              if (aside) next.aside = aside;
              else delete next.aside;
              return next;
            });
          }
          break;
        case "other_account":
          other = true;
          break;
        case "synced": {
          last2.result = outcome.result;
          last2.more = outcome.more;
          gapsOnly(history2, outcome.older);
          if (outcome.notice) last2.notice = outcome.notice;
          const subject = this.provider.subject(token);
          if (subject) accountRef = accountRefOf(p.account_salt, this.provider.id, subject);
          if (reason === "backfill") {
            const until = outcome.notice?.until ? Date.parse(outcome.notice.until) : NaN;
            history2.next_at = Number.isFinite(until) && until > now ? until : now + BACKFILL_GAP_MS;
          } else if (history2.done === void 0 || outcome.more) {
            history2.done = false;
          }
          if (outcome.notice?.code === "auth_expired" && !test2) {
            toldExpired = this.endOf(token, at) || now;
            await this.markRefused(token, now);
          }
          break;
        }
        case "failed":
          last2.error = outcome.error instanceof TargetError ? outcome.error.code : "error";
          if (reason === "backfill") history2.next_at = now + BACKFILL_RETRY_MS;
          break;
        default:
          break;
      }
      await this.update(id, (e) => {
        const next = withAsks({ ...e, last: last2, history: history2, other_account: other });
        delete next.aside;
        if (accountRef) next.account_ref = accountRef;
        if (outcome.status === "synced") {
          next.last_synced_at = at;
          const b = e.brought ?? { sessions: 0, rounds: 0, shots: 0 };
          next.brought = { sessions: b.sessions + outcome.result.sessions, rounds: b.rounds + outcome.result.rounds, shots: b.shots + outcome.result.shots };
          if (outcome.left !== void 0) next.left = outcome.left;
          else if (reason === "backfill" && !outcome.more) delete next.left;
        }
        if (toldExpired !== void 0) next.told_expired = toldExpired;
        return next;
      });
    }
    /**
     * The key ran out: the target hears it once (an empty batch with `auth_expired`, when its plan is
     * due), so the app can say "sign in again" too. Nothing is asked of the provider.
     */
    async tellExpired(p, entry2, key, reason) {
      const token = key.token;
      const subject = this.provider.subject(token);
      const exp = this.endOf(token, key.at);
      if (!subject || reason === "backfill") return { status: "skipped", why: "expired" };
      const target = new HttpTarget(p, this.targetOpts());
      if (entry2.told_expired === exp) {
        try {
          const st = await target.status("expired");
          if (!st.connected) {
            await this.record(p, entry2, reason, { status: "disconnected" }, token);
            return { status: "disconnected" };
          }
          await this.tookName(entry2.id, st);
        } catch (e) {
          if (e instanceof TargetError && e.code === "token_invalid") {
            await this.record(p, entry2, reason, { status: "failed", error: e }, token);
            return { status: "failed", error: e };
          }
        }
        return { status: "skipped", why: "expired" };
      }
      try {
        const plan = await target.plan(this.provider.id, reason, this.opts.kind, "expired", void 0, this.opts.version);
        if (plan.disconnected) {
          await this.record(p, entry2, reason, { status: "disconnected" }, token);
          return { status: "disconnected" };
        }
        if (plan.outdated) {
          await this.record(p, entry2, reason, { status: "not_due", plan }, token);
          return { status: "not_due", plan };
        }
        if (!plan.due) return { status: "skipped", why: "expired" };
        const batch = {
          format: FORMAT,
          provider: this.provider.id,
          account_ref: accountRefOf(p.account_salt, this.provider.id, subject),
          generated_at: new Date(this.now()).toISOString(),
          generator: { name: this.opts.name, version: this.opts.version },
          sync: { ...plan.plan_id ? { plan_id: plan.plan_id } : {}, reason },
          sessions: [],
          rounds: [],
          notice: { code: "auth_expired", message: "Sign in to the provider again." }
        };
        await target.import(batch);
      } catch (e) {
        if (e instanceof TargetError && e.code === "token_invalid") {
          await this.record(p, entry2, reason, { status: "failed", error: e }, token);
          return { status: "failed", error: e };
        }
        return { status: "skipped", why: "expired" };
      }
      await this.update(entry2.id, (e) => ({ ...e, told_expired: exp, last: { at: new Date(this.now()).toISOString(), reason, status: "told_expired" } }));
      return { status: "told_expired" };
    }
    /** When the next history chunk may be asked about (ms), or null when no target's history waits. */
    async nextBackfill() {
      const times = (await this.entries()).filter((e) => e.history && e.history.done === false && e.asks !== "target").map((e) => e.history?.next_at ?? this.now());
      return times.length ? Math.max(this.now(), Math.min(...times)) : null;
    }
    /**
     * A sync into a file (the web app's *download*): `manual` brings what is new since the last file,
     * `backfill` the next chunk of the older history. Needs a key the player confirmed.
     */
    toFile(reason, write) {
      return this.serial(async () => {
        const key = await this.key();
        const state = await this.keyState();
        if (state.state !== "ready" || !key) return { status: "skipped", why: state.state };
        const target = await FileTarget.open({ storage: this.opts.storage, provider: this.provider.id, write, now: this.now });
        return sync({
          target,
          provider: this.provider,
          credential: key.token,
          reason,
          client: this.opts.kind,
          guard: this.guard,
          ...this.opts.fetch ? { fetch: this.opts.fetch } : {},
          ...this.opts.sleep ? { sleep: this.opts.sleep } : {},
          now: this.now,
          generator: { name: this.opts.name, version: this.opts.version }
        });
      });
    }
    // -------------------------------------------------------------------------
    // What a client shows
    // -------------------------------------------------------------------------
    /**
     * Not in the queue: it only reads what is kept, and the popup must not wait for a sync to end before it can
     * show that one runs (a "Yes, that's me" seemed to do nothing for seconds, 18 Nov).
     */
    async status() {
      const key = await this.keyState();
      const entries = await this.entries();
      await this.testsReady();
      const tests = new Map(this.tests.list().map((m) => [m.key, m]));
      const testStates = /* @__PURE__ */ new Map();
      for (const [id, m] of tests) {
        let tc = null;
        try {
          tc = await this.guard.counts(guardAccount(this.provider.id, m.subject));
        } catch {
          tc = null;
        }
        testStates.set(id, { name: m.name, player: m.player, valid_until: m.valid_until, at: m.at, counts: tc });
      }
      const real = entries.filter((e) => !tests.has(e.id));
      const stored = await this.key();
      const subject = stored ? this.provider.subject(stored.token) : null;
      let counts = null;
      if (subject) {
        try {
          counts = await this.guard.counts(guardAccount(this.provider.id, subject));
        } catch {
          counts = null;
        }
      }
      const asking2 = await this.asking();
      const testAsking = asking2 && entries.some((e) => e.id === asking2.id) && !over(asking2.valid_until, this.now()) ? asking2 : null;
      const signing = real.filter((e) => e.id !== testAsking?.id);
      let attention = null;
      if (signing.some((e) => lastOutdated(e.last, this.opts.version))) attention = "update";
      else if (key.state === "confirm" || testAsking) attention = "confirm";
      else if (key.state === "other" || signing.some((e) => e.other_account)) attention = "other_account";
      else if (signing.length && (key.state === "none" || key.state === "expired")) attention = "sign_in";
      return {
        kind: this.opts.kind,
        provider: { id: this.provider.id, name: this.provider.name, ...this.provider.notice ? { notice: this.provider.notice } : {} },
        key,
        rejected: (await this.accounts(REJECTED)).length > 0,
        pairings: entries.map((e) => {
          const test2 = testStates.get(e.id);
          return { ...e, host: hostOf(e.base), signin: test2 ? "ready" : signinOf(key, e), ...test2 ? { test: test2 } : {} };
        }),
        testAsking,
        running: [...this.active],
        player: key.state === "ready" ? await this.player(subject) : null,
        ended: await readList(this.opts.storage, this.k.ended),
        counts,
        attention,
        version: this.opts.version
      };
    }
    // -------------------------------------------------------------------------
    // Test mode (spec/test-mode.md)
    // -------------------------------------------------------------------------
    async asking() {
      try {
        const raw = await this.opts.storage.get(this.k.testAsking);
        const v = raw ? JSON.parse(raw) : null;
        if (!v || typeof v.id !== "string" || typeof v.name !== "string" || typeof v.target !== "string" || typeof v.valid_until !== "string" || typeof v.at !== "number" || !v.who) return null;
        return v;
      } catch {
        return null;
      }
    }
    async dropAsking() {
      await this.opts.storage.remove(this.k.testAsking);
      await this.blobs.remove(this.k.testAskingBlob).catch(() => void 0);
    }
    /**
     * A test code (or the test link) for one of this client's pairings: the scenario comes from that app with the
     * pairing's import token, and "Is this your account?" is asked about it through the guard, under the scenario's own
     * account - nothing synced, nothing changed for the pairing before the yes (`confirmTest`). `id` picks the pairing
     * when there are several and the link names none. Never throws for what can happen: a reason to show.
     */
    fetchTest(typed, id) {
      return this.serial(async () => {
        const input = readTestInput(typed);
        if (!input) return { ok: false, error: "code" };
        const pairings = await this.pairings();
        if (!pairings.length) return { ok: false, error: "unpaired" };
        let p;
        if (input.target) p = pairings.find((x) => this.pid(x.base) === this.pid(input.target));
        else if (id) p = pairings.find((x) => this.pid(x.base) === id);
        else if (pairings.length === 1) p = pairings[0];
        else return { ok: false, error: "which" };
        if (!p) return { ok: false, error: "unpaired" };
        const pid = this.pid(p.base);
        const entry2 = (await this.entries()).find((e) => e.id === pid);
        if (!entry2) return { ok: false, error: "unpaired" };
        let scenario;
        try {
          scenario = await new HttpTarget(p, this.targetOpts()).testScenario(input.code);
        } catch (e) {
          if (!(e instanceof TargetError)) return { ok: false, error: "unreachable" };
          if (e.code === "token_invalid") {
            await this.record(p, entry2, "manual", { status: "failed", error: e }, "");
            return { ok: false, error: "revoked" };
          }
          const map = {
            bad_request: "code",
            code_invalid: "code",
            test_unavailable: "unavailable",
            not_test_account: "not_test_account",
            code_expired: "expired",
            rate_limited: "rate_limited",
            unreachable: "unreachable",
            unavailable: "unreachable",
            bad_answer: "answer"
          };
          return { ok: false, error: map[e.code] ?? "unreachable" };
        }
        if (scenario.provider !== this.provider.id || entry2.provider !== this.provider.id) return { ok: false, error: "provider" };
        let who2;
        try {
          const r = replay(scenario, { now: this.now, ...this.opts.sleep ? { sleep: this.opts.sleep } : {} });
          const account = guardAccount(r.id, r.subject(r.credential));
          await this.guard.beginRun(account);
          const ctx = providerContext({ guard: this.guard, account, reason: "connect", now: this.now });
          who2 = await r.who(ctx, r.credential);
        } catch {
          return { ok: false, error: "answer" };
        }
        try {
          await this.blobs.set(this.k.testAskingBlob, JSON.stringify(scenario));
          const asking2 = { id: pid, target: entry2.name, name: scenario.name, who: who2, valid_until: scenario.valid_until, at: this.now() };
          await this.opts.storage.set(this.k.testAsking, JSON.stringify(asking2));
        } catch {
          await this.dropAsking().catch(() => void 0);
          return { ok: false, error: "not_kept" };
        }
        return { ok: true, id: pid };
      });
    }
    /**
     * The tester's answer to "Is this your account?" for a test. Yes: the pairing syncs from the scenario from now on
     * (start one with `connect`), until `endTest`, the pairing ends or the scenario's `valid_until`. No: it is dropped.
     */
    confirmTest(yes) {
      return this.serial(async () => {
        const asking2 = await this.asking();
        if (!asking2) return { ok: false, error: "gone" };
        try {
          if (!yes) return { ok: true, id: asking2.id };
          if (!(await this.pairings()).some((p) => this.pid(p.base) === asking2.id)) return { ok: false, error: "unpaired" };
          let text2;
          try {
            text2 = await this.blobs.get(this.k.testAskingBlob);
          } catch {
            text2 = null;
          }
          let read = null;
          try {
            read = text2 === null ? null : readTestScenario(JSON.parse(text2), new Date(this.now()).toISOString());
          } catch {
            read = null;
          }
          if (!read?.ok) return { ok: false, error: read?.error === "expired" ? "expired" : "not_kept" };
          try {
            await this.testsReady();
            await this.tests.start(asking2.id, read.scenario, asking2.who.player);
          } catch {
            return { ok: false, error: "not_kept" };
          }
          return { ok: true, id: asking2.id };
        } finally {
          await this.dropAsking().catch(() => void 0);
        }
      });
    }
    /** The tester ends a pairing's test: the scenario leaves this browser; the pairing stays. */
    endTest(id) {
      return this.serial(async () => {
        await this.testsReady();
        await this.tests.end(id);
      });
    }
    /** The player saw that a target ended the connection. */
    clearEnded() {
      return this.serial(() => this.opts.storage.remove(this.k.ended));
    }
    /** The guard's log of the last 14 days, for the player to keep (spec/guard.md). */
    exportLog() {
      return this.serial(() => this.guard.exportLog());
    }
  };
  function over(validUntil, now) {
    const t2 = Date.parse(validUntil);
    return !Number.isFinite(t2) || now >= t2;
  }
  function signinOf(key, entry2) {
    return key.state === "ready" && entry2.other_account ? "other" : key.state;
  }
  function fingerprint(token) {
    return base64url(sha256(utf8(`glmsync-refused|${token}`))).slice(0, 22);
  }
  function gapsOnly(history2, older) {
    if (older === false) history2.older = false;
    else delete history2.older;
  }

  // packages/browser/src/messages.ts
  var en = {
    "app.name": "Golf Stats Sync",
    "app.tagline": "Your golf data from your own accounts – launch monitor and handicap record – into the app of your choice.",
    "app.unofficial.trackman": "Unofficial: not affiliated with, endorsed or supported by Trackman. Reads your own account with your own sign-in, like Trackman’s web portal.",
    "app.unofficial.foresight": "Unofficial: not affiliated with, endorsed or supported by Foresight Sports or Bushnell. Reads your own FSX Live account with this browser’s sign-in, like FSX Live’s web portal.",
    "key.title": "Trackman sign-in",
    "key.none": "Not signed in to Trackman in this browser yet.",
    "key.noneHint": "Open the Trackman portal and sign in (or just open it if you are signed in): the extension takes your sign-in from there by itself.",
    "key.ready": "Signed in, until {date}.",
    "key.readyOpen": "Signed in.",
    "key.expired": "Your Trackman sign-in has run out.",
    "key.expiredHint": "Open the Trackman portal and sign in again; syncing then goes on by itself.",
    "fsx.key.noneHint": "Open FSX Live and sign in (or just open it if you are signed in): the extension notices by itself which account it is. Your sign-in stays with the browser.",
    "fsx.key.expiredHint": "Open FSX Live and sign in again; syncing then goes on by itself.",
    "fsx.web": "FSX Live can be fetched only with the browser extension: a web page can’t reach it. Install the extension and open this link again.",
    "key.other": "The Trackman account signed in here is not the one your app has connected.",
    "key.otherHint": "Sign out in the Trackman portal and sign in with your own account – or disconnect in your app first.",
    "key.openPortal": "Open the Trackman portal",
    "key.forget": "Forget the sign-in here",
    "key.switch": "Sign in with another Trackman account",
    "key.switchHint": "Signs you out of Trackman in this browser. Then open the portal and sign in with your own account – the extension takes it from there.",
    "confirm.title": "Is this your Trackman account?",
    "confirm.activities": "{count} activities, the newest on {date}",
    "confirm.activitiesAt": "{count} activities, the newest on {date} at {place}",
    "confirm.noActivities": "No activities yet.",
    "confirm.noName": "(no name given)",
    "confirm.why": "Only your own account: data of someone else signed in on this computer must not go to your app.",
    "confirm.yes": "Yes, that’s me",
    "confirm.no": "No",
    "confirm.unavailable": "Trackman couldn’t be asked who this is right now.",
    "confirm.guard": "Enough asked of Trackman for now; try again a little later.",
    "confirm.retry": "Try again",
    "confirm.rejected": "All right: nothing is fetched with this sign-in. Sign out in the Trackman portal and sign in with your own account.",
    "confirm.checking": "Checking …",
    "confirm.done": "Connected. Your data is being fetched now.",
    "pairings.title": "Connected apps",
    "pairings.none": "Not connected with an app yet. Start in the app that should get your data: it opens a page that connects this browser.",
    "pairing.connected": "Connected with {name}",
    "pairing.never": "Nothing fetched yet.",
    "pairing.last": "{when}: {what}",
    "pairing.fetchNow": "Fetch now",
    "pairing.fetching": "Fetching …",
    "pairing.disconnect": "Disconnect",
    "pairing.disconnectAsk": "Disconnect from {name}? Nothing more is sent there; what it has stays there.",
    "pairing.history.more": "Older history: still coming, a part every few minutes.",
    "pairing.history.done": "Older history: complete.",
    "pairing.history.gaps": "Older history: complete; gaps are still being filled.",
    "last.synced": "{what}",
    "last.not_due": "Up to date – {name} plans the next look.",
    "last.busy": "Another of your devices is fetching right now.",
    "last.busy_who": "{who} is fetching right now.",
    "last.busy_since": "{who} is fetching right now, since {time}.",
    "last.who.extension": "the browser extension in another browser",
    "last.who.web": "the web app",
    "last.who.companion": "Golf Stats Sync on your phone",
    "last.who.embedded": "the app on your phone itself",
    "last.other_account": "Another Trackman account than the one {name} has connected.",
    "last.told_expired": "{name} was told your sign-in ran out.",
    "last.outdated": "{name} needs a newer version.",
    "update.extension": "{target} needs a newer version of this extension.",
    "update.web": "{target} needs a newer version of this page.",
    "update.button": "Update now",
    "update.checking": "Looking for the update …",
    "update.none": "No newer version is out yet – try again later.",
    "update.failed": "That didn’t work – try again later.",
    "last.cancelled": "Stopped.",
    "last.failed": "Didn’t work: {error}",
    "result.some": "{sessions} new sessions, {shots} shots, {rounds} new rounds",
    "result.nothing": "nothing new",
    "result.duplicates": " ({duplicates} there already)",
    "notice.auth_expired": "Your Trackman sign-in ran out – sign in again in the portal.",
    "notice.guard_limit": "Enough asked of Trackman for now; it goes on by itself later.",
    "notice.guard_limit_until": "Enough asked of Trackman for now; it goes on by itself from {time}.",
    "notice.provider_blocked": "Trackman couldn’t be reached from here.",
    "notice.provider_unavailable": "Trackman isn’t answering properly right now; it is tried again later.",
    "notice.partial": "Not everything could be fetched this time; the rest comes later.",
    "error.unreachable": "the app couldn’t be reached",
    "error.unavailable": "the app had a problem",
    "error.rate_limited": "the app asked to wait a little",
    "error.too_large": "too much at once for the app",
    "error.invalid_batch": "the app refused the data",
    "error.bad_answer": "the app answered with something unexpected",
    "error.provider_unknown": "the app doesn’t take Trackman data",
    "error.test_data": "the app’s account is no test account, so it takes no test data (nothing was stored there)",
    "error.error": "an unexpected error",
    "ended.disconnected": "{name} ended the connection ({date}).",
    "ended.revoked": "{name} no longer takes data from here (removed there, {date}).",
    "ended.ok": "OK",
    "test.enter": "Enter a test code",
    "test.badge": "Test mode – made-up data",
    "test.codeLabel": "Test code (or the test link)",
    "test.forWhich": "For which app?",
    "test.fetch": "Get the test",
    "test.fetching": "Getting the test …",
    "test.scenario": "Test “{name}” from {target}",
    "test.notice": "Made-up data from a test scenario of {target}. Nothing is asked of Trackman; the limits on requests hold as always.",
    "test.until": "The test runs until {date} at the latest.",
    "test.active": "Signed in as {player} (test since {date})",
    "test.end": "End test mode",
    "test.endAsk": "End test mode? The made-up data leaves this browser and syncing to {target} pauses. What arrived there stays there; you can delete it in that app.",
    "test.error.code": "That test code isn’t right. Check it, or get a new one in your app.",
    "test.error.unpaired": "Connect with the app first (start there), then enter the test code again.",
    "test.error.which": "Pick the app the test code is for.",
    "test.error.unavailable": "This app has no test mode.",
    "test.error.not_test_account": "Test codes only work with a test account of that app. Your connection stays as it is.",
    "test.error.expired": "That test code has expired. Get a new one in your app.",
    "test.error.rate_limited": "Too many tries: wait a little, then try again.",
    "test.error.unreachable": "The app couldn’t be reached. Check your connection and try again.",
    "test.error.revoked": "The app has ended this connection. Connect again in the app, then enter the test code.",
    "test.error.provider": "This test is for a provider this browser doesn’t sync.",
    "test.error.answer": "The app answered with a test this browser can’t read.",
    "test.error.not_kept": "This browser couldn’t keep the test (a private window, or the disk full?). Try again in a normal window.",
    "test.error.gone": "That question is no longer open. Enter the test code again.",
    "test.noticeHcp": "Made-up data from a test scenario of {target}, in place of golf.de’s pages. Nothing is asked of golf.de; Fetch all keeps its pace and its runs a day.",
    "test.endAskHcp": "End test mode? The made-up record leaves this browser, and {target} gets golf.de’s own pages again. What arrived there stays there; you can delete it in that app.",
    "guard.title": "Requests to Trackman",
    "guard.counts": "Last hour {hour} of {perHour} · last 24 hours {day} of {perDay}",
    "guard.blocked": "Paused until {time}.",
    "guard.why": "Never more than a person clicking through the portal: limits that can’t be switched off.",
    "guard.export": "Export the log",
    "connect.title": "Connect with an app",
    "connect.ask": "The app at {host} asks for your Trackman data.",
    "connect.what": "Golf Stats Sync then fetches from your own Trackman account when the app’s plan says so and sends it to {host} – nowhere else. Your sign-in stays here.",
    "connect.permission": "Your browser will ask once whether the extension may talk to {host}.",
    "connect.allow": "Allow and connect",
    "connect.cancel": "Cancel",
    "connect.working": "Connecting …",
    "connect.done": "Connected with {name}.",
    "connect.next": "Now sign in to the Trackman portal (if you aren’t already) – the rest runs by itself.",
    "connect.close": "Close",
    "connect.finished": "Done. You can close this tab.",
    "connect.denied": "Without the permission for {host} the extension can’t send data there.",
    "connect.gone": "This request to connect is no longer here. Start again in your app.",
    "connect.error.link": "This connection link isn’t valid.",
    "connect.error.provider": "This app wants data of a launch monitor this version can’t fetch.",
    "connect.error.code": "The code has run out or was used already. Start again in your app.",
    "connect.error.unreachable": "The app couldn’t be reached. Try again in a moment.",
    "connect.error.refused": "The app refused to connect.",
    "connect.error.rate_limited": "The app asked to wait a little. Try again in a few minutes.",
    "connect.error.answer": "The app answered with something unexpected.",
    "connect.askHcp": "The app at {host} asks for your handicap record from golf.de.",
    "connect.whatHcp": "Golf Stats Sync then reads along while you open your record on golf.de and sends what is new to {host} – nowhere else. Your sign-in stays on golf.de.",
    "connect.nextHcp": "Now open your History Sheet on golf.de (signed in as always): the extension reads along.",
    "connect.openHcp": "Open the History Sheet on golf.de",
    "hcp.title": "Handicap record (golf.de)",
    "hcp.connected": "Connected with {name}",
    "hcp.how": "Open golf.de signed in and tap “Fetch all” there: the extension opens your History Sheet, Scoring Record and result lists, reads along and sends what is new.",
    "hcp.fetchAllMore": "It pauses between pages and only operates golf.de’s own page: it asks golf.de nothing of its own.",
    "more.how": "How it works",
    "hcp.open": "Open the History Sheet",
    "hcp.seen": "{seen} results seen on golf.de, {fresh} not sent yet.",
    "hcp.seenNone": "Nothing seen on golf.de yet.",
    "hcp.auto": "Send by itself (a few seconds after the last page)",
    "hcp.autoFetch": "Fetch all by itself when the app says it’s due (once a day at most, in a background tab, only while you’re signed in on golf.de)",
    "hcp.send": "Send now",
    "hcp.sending": "Sending …",
    "hcp.last": "{when}: {what}",
    "hcp.brought": "{count} new or completed",
    "hcp.nothing": "nothing new",
    "hcp.notDue": "the app didn’t want anything just now",
    "hcp.failed": "didn’t work: {error}",
    "hcp.other": "Another golf.de account than the one {name} has connected: nothing is sent there.",
    "hcp.waiting": "Open “Mein Bereich” on golf.de once, so the extension knows whose record it is.",
    "hcp.signedOut": "golf.de says you aren’t signed in there.",
    "hcp.changed": "golf.de looks different from what this version knows: nothing of it was read. Please update the extension.",
    "hcp.disconnect": "Disconnect",
    "hcp.disconnectAsk": "Disconnect from {name}? Nothing more of your handicap record is sent there; what it has stays there.",
    "line.label": "Golf Stats Sync",
    "line.fresh": "{seen} results seen · {fresh} new for {name}",
    "line.freshAuto": "{seen} results seen · {fresh} new – they go to {name} in a moment",
    "line.all": "{seen} results seen · {name} has them all",
    "line.none": "reads along for {name}",
    "line.waiting": "open “Mein Bereich” once, so it knows whose record this is",
    "line.other": "another golf.de account than {name}’s – nothing is sent",
    "line.sending": "sending to {name} …",
    "line.failed": "couldn’t send ({error}) – tried again with the next page",
    "line.signedOut": "not signed in on golf.de",
    "line.changed": "this page looks different than expected – nothing read",
    "line.partChanged": "a part of golf.de looked different than expected and was left out",
    "line.partChangedIn": "a part of golf.de ({parts}) looked different than expected and was left out",
    "line.part.results": "result lists",
    "line.part.GetScoringRecords": "Scoring Record",
    "line.part.GetHandicapHistorySheet": "History Sheet",
    "line.part.GetMemberDetails": "account details",
    "line.part.card": "scorecards",
    "line.scoringSkipped": "Scoring Record not found – left out",
    "line.cardsTaken": "{count} scorecards handed over",
    "line.limit": "Fetch all has run often enough today – again from {time}",
    "line.limitTomorrow": "Fetch all has run often enough today – again tomorrow from {time}",
    "line.cardsOf": "{have} of {total} tournaments with a scorecard read",
    "line.done": "Done: everything is with {name} – {seen} results",
    "line.doneCards": "Done: everything is with {name} – {seen} results, all {cards} scorecards",
    "line.cardsLeftOut": "{count} scorecards left out",
    "line.cardsWhy.no_card": "not shown in time",
    "line.cardsWhy.out_of_sight": "not wholly in sight",
    "line.cardsWhy.no_picture": "picture not taken",
    "line.cardsWhy.late": "picture not taken in time",
    "line.cardsWhy.refused": "not taken by the app",
    "line.listsLeftOut": "{count} result lists left out",
    "line.changedWhat": "(answer: {what})",
    "line.send": "Send",
    "line.hide": "Hide",
    "pair.hcpNeedsExtension": "Reading your handicap record along on golf.de needs the browser extension (Chrome, Edge or Firefox on a computer).",
    "link.title": "Golf Stats Sync",
    "link.notInstalled": "Golf Stats Sync didn’t open on this phone – it may not be installed yet.",
    "link.open": "Open Golf Stats Sync",
    "link.installAndroid": "Install Golf Stats Sync (Android)",
    "link.installIos": "Golf Stats Sync on the iPhone (in testing)",
    "link.again": "Once it is installed, go back to your app and tap the button there again.",
    "link.computerSync": "Fetching now happens in Golf Stats Sync on your phone, or in the browser extension on a computer: open this link on your phone.",
    "link.computerSignin": "Handing your sign-in to an app happens on your phone, in Golf Stats Sync: start it in that app on your phone.",
    "link.forwarding": "On to the pairing page …",
    "link.invalid": "This page was opened without a valid link. Start again in your app.",
    "pair.title": "Connect Golf Stats Sync",
    "pair.looking": "Looking for the browser extension …",
    "pair.extension": "The extension takes over – confirm in its tab beside this one.",
    "pair.paired": "Connected with {name}. You can close this page.",
    "pair.handedOver": "The extension took over in its tab beside this one. You can close this page.",
    "pair.failed": "That didn’t work: {why}",
    "pair.invalid": "This page was opened without a valid connection link. Start again in your app.",
    "pair.noExtension": "Connecting needs the browser extension.",
    "pair.install": "Install the extension",
    "pair.waiting": "Install it and leave this page open – it connects by itself.",
    "pair.waitOver": "This page stopped waiting. Installed it meanwhile? Reload this page.",
    "pair.notInStores": "Not in the browser stores yet: see the installation guide.",
    "pair.otherBrowser": "This browser can’t run the extension: open this link in Chrome, Edge or Firefox on a computer.",
    "pair.copy": "Copy the link",
    "pair.copied": "Copied. The link works for ten minutes.",
    "pair.copyFailed": "Couldn’t copy: copy the address from the address bar.",
    "pair.phone": "On a phone, Golf Stats Sync connects in its app.",
    "web.title": "Golf Stats Sync – by hand",
    "web.intro": "Without the extension: fetch your data here while this page is open, send it to a connected app or save it as a file. Everything stays in this browser.",
    "web.extensionBetter": "With the browser extension this runs in the background.",
    "web.bookmarkHow": "Drag this button to your bookmarks bar. Then click it on the Trackman portal while you are signed in: it copies your key.",
    "web.bookmark": "Get Trackman key",
    "web.pasteLabel": "Paste your Trackman key",
    "web.pasteButton": "Use this key",
    "web.keyInvalid": "That isn’t a Trackman key.",
    "web.keyExpired": "That key has run out; get a new one from the portal.",
    "web.keyRejected": "You said this account isn’t yours. Sign in with your own in the portal.",
    "web.keyRejectedUndo": "It is mine after all",
    "web.fileTitle": "As a file",
    "web.fileNew": "New data as a file",
    "web.fileHistory": "Next part of the older history",
    "web.fileDone": "Saved: {what}.",
    "web.fileNothing": "Nothing new for a file.",
    "web.fileHow": "A file in the open format olmd/1 – most apps that take it have an import for it.",
    "home.how": "Your app plans when; the extension fetches from your own Trackman account right here and hands it over. No server in between; your sign-in stays here.",
    "home.manual": "Without the extension, by hand",
    "home.spec": "The open format and the API for apps",
    "footer.source": "Open source (MIT)",
    "footer.help": "Help",
    "wizard.progress": "Step {index} of {total}",
    "wizard.label.signin": "Sign in",
    "wizard.label.account": "Account",
    "wizard.label.load": "First data",
    "wizard.label.done": "Done",
    "wizard.yourApp": "your app",
    "wizard.unconfirmed.sign_in": "Not yet connected with {target} – sign in at {service}",
    "wizard.unconfirmed.confirm": "Not yet connected with {target} – confirm your account",
    "wizard.title.signin": "Sign in at {service}",
    "wizard.title.account": "Is this your {service} account?",
    "wizard.title.load": "Fetching your data …",
    "wizard.title.loadDone": "Done – fetching your data …",
    "wizard.title.loadHcp": "Your results …",
    "wizard.title.done": "Done",
    "wizard.brought": "{sessions} sessions, {rounds} rounds fetched",
    "wizard.broughtNone": "Nothing in your account to fetch yet.",
    "wizard.broughtResults": "{results} results sent to {target}",
    "wizard.more": "Older data follows bit by bit – about {left} sessions still to come.",
    "wizard.moreSoon": "Older data follows bit by bit.",
    "wizard.complete": "Your history is complete.",
    "wizard.hcpWaiting": "Open your History Sheet on golf.de: what you open goes to {target}.",
    "wizard.hcpMore": "More results come whenever you open further pages of your record.",
    "wizard.back": "Back to {target}",
    "wizard.backHint": "You can go back to {target} now; the rest comes by itself.",
    "wizard.backHintWeb": "You can go back to {target} now. The rest comes while this page stays open.",
    "wizard.cancel": "Cancel the connection with {target}",
    "wizard.newest": "Newest activity on {date}",
    "wizard.newestAt": "Newest activity on {date} at {place}",
    "wizard.hcpIndex": "Handicap index {index}, as of {date}",
    "wizard.hcpNamed": "golf.de named an account, without its handicap index.",
    "wizard.hcpRejected": "All right: nothing of this account is sent. Sign out on golf.de and sign in with your own.",
    "wizard.label.service": "Service",
    "wizard.title.pairStart": "Start in your app",
    "wizard.pairStartHow": "A connection starts in the app that should get your data, not here: open it and tap “Connect” there. It brings you back here by itself.",
    "wizard.pairWhat": "Your data then goes to {host} – nowhere else.",
    "wizard.title.service": "Connect with {target}",
    "wizard.connectLm": "Connect launch monitor",
    "wizard.connectHcp": "Connect handicap record",
    "wizard.serviceLm": "Launch monitor",
    "wizard.serviceHcp": "Handicap record",
    "wizard.serviceMore": "More launch monitors to follow.",
    "wizard.signinHow": "Sign in there – the extension takes it from there.",
    "connections.title": "Connections",
    "connections.new": "Connect new",
    "connections.none": "Nothing connected yet.",
    "connections.back": "All connections",
    "connections.open": "Details",
    "connections.titleAccount": "{service} · {account}",
    "connections.targets": "to {targets}",
    "connections.noApp": "not connected with an app",
    "connections.state.setup": "Not set up yet – continue",
    "connections.state.running": "Running",
    "connections.state.history": "Loading the history",
    "connections.state.expired": "Run out – sign in again",
    "connections.state.other": "Another account signed in",
    "connections.state.failed": "Last fetch failed",
    "connections.state.test": "Test mode",
    "connections.state.ended": "No longer connected with {target} – connect again there",
    "connections.state.outdated": "Update needed",
    "line.confirm": "not yet connected with {name} – confirm your account",
    "line.confirmButton": "Confirm",
    "line.rejected": "not your account – nothing goes to {name}",
    "line.fetchAll": "Fetch all",
    "line.cardsHint": "With the scorecards: tap the Golf Stats Sync icon in the toolbar first, then Fetch all",
    "line.stop": "Stop",
    "line.runStart": "fetching all for {name} – History Sheet …",
    "line.runHistory": "fetching all for {name} – History Sheet, {done} of {total}",
    "line.runScoring": "fetching all for {name} – Scoring Record …",
    "line.runLists": "fetching all for {name} – result list {done} of {total}",
    "line.runCards": "fetching all for {name} – scorecard {done} of {total}",
    "line.runToCards": "fetching all for {name} – sending, then the scorecards …",
    "line.progress": "How far Fetch all is",
    "line.runStopped.signed_out": "stopped: not signed in on golf.de any more",
    "line.runStopped.other_account": "stopped: another golf.de account is signed in",
    "line.runStopped.changed_page": "stopped: golf.de didn’t answer as expected – what was read so far goes to {name}",
    "line.runStopped.interrupted": "interrupted – what was read so far goes to {name}",
    "line.again": "Tap “Fetch all” to go on.",
    // One tournament from golf.de's page (spec 1.19.0, spec/hcp.md *Taking one tournament*): the button and its answer.
    "event.take": "Add to {name}",
    "event.taking": "Adding to {name} …",
    "event.new": "Added to your calendar in {name}.",
    "event.known": "Already in your calendar in {name}.",
    "event.updated": "Updated in your calendar in {name}.",
    "event.kept": "What you changed there stays.",
    "event.error.changed_page": "This page can’t be read – golf.de may have changed it. Nothing was sent.",
    "event.error.no_pairing": "Not connected with {name} any more.",
    "event.error.not_offered": "{name} doesn’t take tournaments.",
    "event.error.account_inactive": "Your account in {name} isn’t active right now – nothing was added.",
    "event.error.ended": "The connection with {name} has ended – connect golf.de again in {name}.",
    "event.error.rate_limited": "Enough tournaments for now – try again in {minutes} min.",
    "event.error.calendar_full": "Your calendar in {name} takes no more dates.",
    "event.error.too_old": "This tournament is too long ago for {name}.",
    "event.error.too_far_ahead": "This tournament is too far ahead for {name}.",
    "event.error.refused": "{name} didn’t take this tournament.",
    "event.error.unreachable": "{name} can’t be reached right now – try again later.",
    "event.error.failed": "That didn’t work – try again.",
    "hcp.fetchAllLimit": "Fetch all has run often enough today; tomorrow again.",
    // A professional's own pages (spec/prores.md, 1.15.0): the world rankings, sent on the player's tap.
    "pro.title": "World ranking (OWGR, Rolex)",
    "pro.service": "World ranking",
    "pro.how": "Open your own world ranking page (OWGR for men, Rolex Rankings for women) and tap “Send” in the line at the bottom. Only what it shows you goes to {target}.",
    "pro.howMore": "It reads only what the page shows you – rank, points, tournaments – and asks the site nothing of its own.",
    "pro.find": "Search for your name there and open your page.",
    "pro.openOwgr": "Open the OWGR",
    "pro.openRolex": "Open the Rolex Rankings",
    "pro.connected": "Connected with {name}",
    "pro.none": "Nothing sent yet.",
    "pro.last.sent": "{when}: {site} sent, {count} tournaments",
    "pro.last.not_due": "{when}: {site} – the app didn’t want anything just now",
    "pro.last.other_player": "{when}: {site} – the app asks whether the page is yours",
    "pro.last.rejected": "{when}: {site} – not sent, you said the page isn’t yours",
    "pro.last.other_account": "{when}: {site} – the app has another page of this ranking connected: nothing sent",
    "pro.last.failed": "{when}: {site} – didn’t work: {error}",
    "pro.question": "This page of the {site} is for “{name}”, and {targets} knows you by another name. Is this page yours?",
    "pro.questionWhy": "Only your own page: someone else’s ranking must not go to your app.",
    "pro.yes": "Yes, it’s mine",
    "pro.no": "No",
    "pro.disconnect": "Disconnect",
    "pro.disconnectAsk": "Disconnect from {name}? Nothing more of your world ranking is sent there; what it has stays there.",
    "proLine.ready": "Golf Stats Sync: send this page to {targets}",
    "proLine.send": "Send",
    "proLine.reading": "Reading the page …",
    "proLine.sent": "Sent to {targets}.",
    "proLine.notDue": "{targets} didn’t want anything just now.",
    "proLine.ask": "{targets} asks whether this page is yours.",
    "proLine.answer": "Answer",
    "proLine.rejected": "Not sent: you said this page isn’t yours.",
    "proLine.otherAccount": "{targets} has another page of this ranking connected: nothing sent.",
    "proLine.changed": "This page looks different from what Golf Stats Sync knows: nothing of it was read. Please update the extension.",
    "proLine.failed": "Didn’t work: {error}. Try again a little later.",
    "tourLine.running": "Fetching your tournaments: {done} of {total} …",
    "tourLine.limit": "Fetch all has run often enough today; tomorrow again.",
    "runLine.running": "Fetching all for you: step {done} of {total} …",
    "runLine.busy": "Fetch all is already running in another tab; it goes on there.",
    "runLine.stopped.changed_page": "Fetch all stopped: the page looked different than expected. What was read so far went out.",
    "runLine.stopped.no_answer": "Fetch all stopped: the page didn’t answer. What was read so far went out.",
    "runLine.stopped.other_player": "Fetch all stopped: another player’s page opened. Nothing was sent.",
    "seasonLine.otherTour": "Golf Stats Sync doesn’t read this tour: nothing of it was read.",
    "seasonLine.nothing": "Nothing to send on this page yet: no finished tournament and no standing.",
    "ocsLine.noResults": "This page shows no results of the season: nothing to send. Pick a season with tournaments.",
    "ocsLine.oomRead": "Rank {rank} of the Order of Merit read: it goes along when you send your profile.",
    "ocsLine.oomMissing": "You aren’t on this Order of Merit (or not in this season’s): nothing of it was read.",
    "alpsLine.pickRecord": "Pick “This Season record” under Select Report: your rounds are there. “Results” adds the par, “Order of Merit” your rank.",
    "alpsLine.fetchAll": "Tap “Fetch all”: it picks the reports under Select Report for you (your rounds, the par, your rank). Or pick them yourself.",
    "alpsLine.read": "{count} tournaments with rounds read{more}. Send them, or pick another report first.",
    "alpsLine.withPar": ", with the par",
    "alpsLine.withRank": ", rank {rank}",
    "wizard.connectPro": "Connect world ranking",
    "wizard.servicePro": "World ranking",
    "pair.proNeedsExtension": "Your world ranking page is read in your browser: that needs the browser extension (Chrome, Edge or Firefox on a computer).",
    "shape.title": "Developer tools: record a portal’s shape",
    "shape.intro": "For adding another launch monitor: records only the shape of a portal’s traffic for a developer – never your sign-in, name or numbers. Nothing is sent.",
    "shape.whatIsInTitle": "What is in the file",
    "shape.portal": "Portal",
    "shape.start": "Start recording",
    "shape.starting": "Starting …",
    "shape.recording": "Recording on {portal} since {time}: {calls} calls to {addresses} addresses seen.",
    "shape.howTo": "In the portal’s tab: sign in if asked, open your sessions, one session, page through it, an older one, and play a video if there is one. Then stop here.",
    "shape.oldTabs": "Tabs of the portal that were open before you started are recorded only once you reload them.",
    "shape.nothingYet": "Nothing seen yet. Is the portal open in the tab that opened? Reload it once if it was open already.",
    "shape.full": "The recording is full: stop it and save the file.",
    "shape.openPortal": "Open {portal} again",
    "shape.stop": "Stop recording",
    "shape.stopped": "Recorded on {portal}: {calls} calls to {addresses} addresses.",
    "shape.empty": "Nothing was recorded. Start again, open the portal in the tab that opens, and click through it before you stop.",
    "shape.whatIsIn": "The addresses the portal called (ids and anything personal replaced by placeholders), the names of fields, parameters, headers and cookies, types, lengths and number ranges rounded outward; of HTML pages the tags, the names of attributes, where links and forms go and the header cells of tables; of downloads the address, type, size, file name pattern and a CSV’s header line; of videos the address, type, codecs, length, picture size, a stream’s variants and segments, and whether the address looks signed (the scheme and how long it held, never the signature). What is not: no sign-in, no text of a page, no token, no cookie value, no name, no e-mail address, none of your numbers – short values only where you tick them below.",
    "shape.candidates": "Short values that repeat (club names, units, say). They help to map a portal’s data; tick a field only if its values say nothing about you.",
    "shape.noCandidates": "No short repeating values to add.",
    "shape.candidate": "{field} at {endpoint}: {values}",
    "shape.preview": "The file, as it will be saved",
    "shape.read": "I have read the file.",
    "shape.save": "Save the file",
    "shape.saved": "Saved as {name} in your downloads.",
    "shape.discard": "Throw the recording away",
    "shape.new": "New recording",
    "shape.interrupted": "The recording on {portal} was cut off (the browser was closed, or the extension was updated or reloaded). Start a new one.",
    "shape.error.no_permission": "The browser didn’t allow access to {portal}. Without it nothing can be recorded: start again and allow it.",
    "shape.error.unknown_portal": "This portal is not on the list.",
    "shape.error.register_failed": "The recording couldn’t start: the browser refused to read along on the portal’s pages. Reload the extension and try again.",
    "shape.error.already_recording": "A recording is running already: stop it first.",
    "shape.error.not_recording": "No recording is running.",
    "shape.error.storage_failed": "The recording couldn’t be kept in the browser’s storage. Close a few tabs and try again.",
    "shape.error.save_failed": "The file couldn’t be saved: {reason}. Try again, or check that downloads are allowed.",
    "shape.error.preview_failed": "The file couldn’t be made from this recording ({reason}). Throw it away and record again.",
    "shape.error.other": "That didn’t work: {reason}. Close this page, open it again and try once more.",
    "shape.downloads": "Also note the downloads the portal starts (where its export comes from). The browser asks once more; only the portal’s are noted: address, type, size, name pattern.",
    "shape.recordingDownloads": "Downloads of {count} kinds seen.",
    "shape.recordingMedia": "Videos of {count} kinds seen.",
    "shape.downloadsOff": "The browser’s own downloads were not noted (not ticked or not allowed on Start); files the portal makes itself still are.",
    "shape.header": "Add the header line of {file}: pick the file you saved. Only its first line goes in, by the rule for a table’s header, read here in the browser.",
    "shape.headerEmpty": "its first line is empty",
    "shape.error.no_download": "This download is no longer in the recording. Record again.",
    "shape.error.header_failed": "The file couldn’t be read ({reason}). Pick it once more.",
    "pair.gspro": "GSPro on this PC",
    "pair.gsproAbout": "Reads GSPro’s own files on this PC – nothing to install.",
    "gspro.title": "GSPro on this PC",
    "gspro.unofficial": "Unofficial: not affiliated with GSPro. Golf Stats Sync only reads GSPro’s files in the folders you pick, here on this PC, and never changes them.",
    "gspro.noPicker": "This needs Chrome or Edge on the computer GSPro runs on.",
    "gspro.pair.title": "1. Connect",
    "gspro.pair.ask": "Connect GSPro on this PC with your app ({host})?",
    "gspro.pair.button": "Connect",
    "gspro.pair.done": "Connected with {name}.",
    "gspro.pair.none": "Not connected yet. Start in your app: launch monitor data, connect on this computer.",
    "gspro.pair.failed": "That didn’t work: {why}",
    "gspro.folders.title": "2. Your two GSPro folders",
    "gspro.folders.gspro": "GSPro folder (with GSPro.db)",
    "gspro.folders.gsproHint": "Usually C:\\GSProV1: the folder GSPro is installed in.",
    "gspro.folders.runtime": "GSPro’s runtime folder (for rounds)",
    "gspro.folders.runtimeHint": "In the picker, type %USERPROFILE%\\AppData\\LocalLow in the address bar, press Enter, then choose the GSPro folder there.",
    "gspro.folders.pick": "Choose folder",
    "gspro.folders.change": "Choose another",
    "gspro.folders.allow": "Allow reading again",
    "gspro.folders.allowHint": "Choose “Allow on every visit”: next time this page reads by itself.",
    "gspro.folders.found": "Found: {file}",
    "gspro.folders.notFound": "{file} is not in this folder. Choose the folder that holds it.",
    "gspro.folders.refused": "The browser didn’t allow this folder: {why}",
    "gspro.check.title": "3. Check",
    "gspro.check.about": "How your GSPro files are built – no shots, times or names. Copy it and send it to whoever helps you set this up.",
    "gspro.check.show": "Show the check",
    "gspro.check.copy": "Copy",
    "gspro.check.copied": "Copied.",
    "gspro.check.copyFailed": "Couldn’t copy: select the text and copy it.",
    "gspro.check.missing": "Missing: {what}. Nothing is sent until it is there.",
    "gspro.units.title": "4. Units",
    "gspro.units.ask": "Which units does GSPro show? Compare with your last range shot.",
    "gspro.units.newest": "Your last range shot in the file: carry {carry}, ball speed {speed}, club {club}.",
    "gspro.units.noShot": "No range shot in the file yet: hit one on GSPro’s range, then read again.",
    "gspro.units.distance": "Distances",
    "gspro.units.speed": "Speeds",
    "gspro.units.yd": "yards",
    "gspro.units.m": "metres",
    "gspro.units.mph": "mph",
    "gspro.units.kmh": "km/h",
    "gspro.units.mps": "m/s",
    "gspro.units.suggested": "Suggested from your files; please check against GSPro.",
    "gspro.units.confirm": "That matches GSPro",
    "gspro.units.confirmed": "Units: {distance}, {speed}.",
    "gspro.units.change": "Change",
    "gspro.preview.title": "5. Before the first send",
    "gspro.preview.range": "{sessions} range sessions with {shots} shots.",
    "gspro.preview.session": "{date}: {shots} shots ({clubs}), carry {from}–{to} m",
    "gspro.preview.open": "A session still running ({rows} shots) goes once it is over.",
    "gspro.preview.rounds": "{count} rounds ready.",
    "gspro.preview.round": "{course}: {holes} holes, {score} strokes",
    "gspro.preview.roundRunning": "A round is being played: it goes once it is over.",
    "gspro.preview.noRounds": "Rounds come from the next round you play with this tab open.",
    "gspro.preview.send": "Send to {name}",
    "gspro.run.title": "Running",
    "gspro.run.keepOpen": "Leave this tab open while you play: it reads along and sends what is new.",
    "gspro.run.sendNow": "Send now",
    "gspro.run.closeSession": "Range session done",
    "gspro.run.endRound": "End the round",
    "gspro.run.roundRunning": "Round being played: it goes once it is over.",
    "gspro.run.sending": "Sending …",
    "gspro.run.sent": "Sent at {time}: {sessions} sessions and {rounds} rounds new.",
    "gspro.run.notDue": "Nothing due yet; the page looks again by itself.",
    "gspro.run.busy": "Another device is sending right now; this page tries again later.",
    "gspro.run.disconnected": "Your app ended the connection. Start again in your app.",
    "gspro.run.otherAccount": "Your app is connected with another GSPro. Disconnect there first.",
    "gspro.run.failed": "Couldn’t send just now ({why}); the page tries again.",
    "gspro.run.history": "Older range history: about {left} sessions still to come.",
    "gspro.run.readFailed": "GSPro.db couldn’t be read just now; the page tries again.",
    "gspro.run.notReady": "Not ready to send yet: {what}."
  };
  var de = {
    "app.name": "Golf Stats Sync",
    "app.tagline": "Deine Golfdaten aus deinen eigenen Konten – Launch Monitor und Stammblatt – in die App deiner Wahl.",
    "app.unofficial.trackman": "Inoffiziell: nicht mit Trackman verbunden, von Trackman weder unterstützt noch empfohlen. Liest dein eigenes Konto mit deiner Anmeldung, wie Trackmans Webportal.",
    "app.unofficial.foresight": "Inoffiziell: nicht mit Foresight Sports oder Bushnell verbunden, von ihnen weder unterstützt noch empfohlen. Liest dein eigenes FSX-Live-Konto mit der Anmeldung dieses Browsers, wie das Webportal von FSX Live.",
    "key.title": "Trackman-Anmeldung",
    "key.none": "In diesem Browser noch nicht bei Trackman angemeldet.",
    "key.noneHint": "Öffne das Trackman-Portal und melde dich an (oder öffne es einfach, wenn du angemeldet bist): Die Erweiterung übernimmt die Anmeldung von dort selbst.",
    "key.ready": "Angemeldet, bis {date}.",
    "key.readyOpen": "Angemeldet.",
    "key.expired": "Deine Trackman-Anmeldung ist abgelaufen.",
    "key.expiredHint": "Öffne das Trackman-Portal und melde dich neu an; danach geht es von selbst weiter.",
    "fsx.key.noneHint": "Öffne FSX Live und melde dich an (oder öffne es einfach, wenn du angemeldet bist): Die Erweiterung merkt selbst, welches Konto es ist. Deine Anmeldung bleibt beim Browser.",
    "fsx.key.expiredHint": "Öffne FSX Live und melde dich neu an; danach geht es von selbst weiter.",
    "fsx.web": "FSX Live geht nur mit der Browser-Erweiterung: Eine Webseite kommt dort nicht hin. Installiere die Erweiterung und öffne diesen Link noch einmal.",
    "key.other": "Das hier angemeldete Trackman-Konto ist nicht das, das deine App verbunden hat.",
    "key.otherHint": "Melde dich im Trackman-Portal ab und mit deinem eigenen Konto an – oder trenne zuerst in deiner App.",
    "key.openPortal": "Trackman-Portal öffnen",
    "key.forget": "Anmeldung hier vergessen",
    "key.switch": "Mit anderem Trackman-Konto anmelden",
    "key.switchHint": "Meldet dich in diesem Browser bei Trackman ab. Dann das Portal öffnen und mit deinem eigenen Konto anmelden – die Erweiterung übernimmt von dort.",
    "confirm.title": "Ist das dein Trackman-Konto?",
    "confirm.activities": "{count} Aktivitäten, die neueste am {date}",
    "confirm.activitiesAt": "{count} Aktivitäten, die neueste am {date} in {place}",
    "confirm.noActivities": "Noch keine Aktivitäten.",
    "confirm.noName": "(kein Name angegeben)",
    "confirm.why": "Nur dein eigenes Konto: Daten von jemand anderem, der an diesem Computer angemeldet ist, dürfen nicht in deine App.",
    "confirm.yes": "Ja, das bin ich",
    "confirm.no": "Nein",
    "confirm.unavailable": "Trackman konnte gerade nicht gefragt werden, wer das ist.",
    "confirm.guard": "Für den Moment genug bei Trackman gefragt; versuch es etwas später noch einmal.",
    "confirm.retry": "Noch einmal versuchen",
    "confirm.rejected": "Alles klar: Mit dieser Anmeldung wird nichts geholt. Melde dich im Trackman-Portal ab und mit deinem eigenen Konto an.",
    "confirm.checking": "Wird geprüft …",
    "confirm.done": "Verbunden. Deine Daten werden jetzt geholt.",
    "pairings.title": "Verbundene Apps",
    "pairings.none": "Noch mit keiner App verbunden. Fang in der App an, die deine Daten bekommen soll: Sie öffnet eine Seite, die diesen Browser verbindet.",
    "pairing.connected": "Verbunden mit {name}",
    "pairing.never": "Noch nichts geholt.",
    "pairing.last": "{when}: {what}",
    "pairing.fetchNow": "Jetzt holen",
    "pairing.fetching": "Holt …",
    "pairing.disconnect": "Trennen",
    "pairing.disconnectAsk": "Von {name} trennen? Dorthin geht dann nichts mehr; was dort ist, bleibt dort.",
    "pairing.history.more": "Ältere Historie: kommt noch, alle paar Minuten ein Stück.",
    "pairing.history.done": "Ältere Historie: vollständig.",
    "pairing.history.gaps": "Ältere Historie: vollständig, Lücken werden noch ergänzt.",
    "last.synced": "{what}",
    "last.not_due": "Aktuell – {name} plant den nächsten Blick.",
    "last.busy": "Gerade holt ein anderes Gerät von dir.",
    "last.busy_who": "Gerade holt {who}.",
    "last.busy_since": "Gerade holt {who}, seit {time}.",
    "last.who.extension": "die Browser-Erweiterung in einem anderen Browser",
    "last.who.web": "die Web-App",
    "last.who.companion": "Golf Stats Sync auf deinem Handy",
    "last.who.embedded": "die App auf deinem Handy selbst",
    "last.other_account": "Ein anderes Trackman-Konto als das, das {name} verbunden hat.",
    "last.told_expired": "{name} weiß, dass deine Anmeldung abgelaufen ist.",
    "last.outdated": "{name} braucht eine neuere Version.",
    "update.extension": "{target} braucht eine neuere Version dieser Erweiterung.",
    "update.web": "{target} braucht eine neuere Version dieser Seite.",
    "update.button": "Jetzt aktualisieren",
    "update.checking": "Suche das Update …",
    "update.none": "Noch keine neuere Version da – bitte später noch einmal.",
    "update.failed": "Das hat nicht geklappt – bitte später noch einmal.",
    "last.cancelled": "Abgebrochen.",
    "last.failed": "Hat nicht geklappt: {error}",
    "result.some": "{sessions} neue Sessions, {shots} Schläge, {rounds} neue Runden",
    "result.nothing": "nichts Neues",
    "result.duplicates": " ({duplicates} schon da)",
    "notice.auth_expired": "Deine Trackman-Anmeldung ist abgelaufen – melde dich im Portal neu an.",
    "notice.guard_limit": "Für den Moment genug bei Trackman gefragt; es geht später von selbst weiter.",
    "notice.guard_limit_until": "Für den Moment genug bei Trackman gefragt; ab {time} geht es von selbst weiter.",
    "notice.provider_blocked": "Trackman war von hier aus nicht erreichbar.",
    "notice.provider_unavailable": "Trackman antwortet gerade nicht richtig; später geht es weiter.",
    "notice.partial": "Diesmal kam nicht alles; der Rest kommt später.",
    "error.unreachable": "die App war nicht erreichbar",
    "error.unavailable": "die App hatte ein Problem",
    "error.rate_limited": "die App bat, kurz zu warten",
    "error.too_large": "zu viel auf einmal für die App",
    "error.invalid_batch": "die App hat die Daten abgelehnt",
    "error.bad_answer": "die App hat unerwartet geantwortet",
    "error.provider_unknown": "die App nimmt keine Trackman-Daten",
    "error.test_data": "das Konto der App ist kein Testkonto, darum nimmt sie keine Testdaten (dort wurde nichts gespeichert)",
    "error.error": "ein unerwarteter Fehler",
    "ended.disconnected": "{name} hat die Verbindung getrennt ({date}).",
    "ended.revoked": "{name} nimmt von hier keine Daten mehr an (dort entfernt, {date}).",
    "ended.ok": "OK",
    "test.enter": "Testcode eingeben",
    "test.badge": "Test-Modus – erfundene Daten",
    "test.codeLabel": "Testcode (oder der Test-Link)",
    "test.forWhich": "Für welche App?",
    "test.fetch": "Test holen",
    "test.fetching": "Test wird geholt …",
    "test.scenario": "Test „{name}“ von {target}",
    "test.notice": "Erfundene Daten aus einem Test-Szenario von {target}. Trackman wird nicht gefragt; die Grenzen für Anfragen gelten wie immer.",
    "test.until": "Der Test läuft höchstens bis {date}.",
    "test.active": "Angemeldet als {player} (Test seit {date})",
    "test.end": "Test-Modus beenden",
    "test.endAsk": "Test-Modus beenden? Die erfundenen Daten verlassen diesen Browser, und das Synchronisieren zu {target} pausiert. Was dort angekommen ist, bleibt dort; du kannst es in der App löschen.",
    "test.error.code": "Dieser Testcode stimmt nicht. Prüf ihn oder hol dir in deiner App einen neuen.",
    "test.error.unpaired": "Verbinde dich erst mit der App (dort anfangen), dann gib den Testcode noch einmal ein.",
    "test.error.which": "Wähle die App, für die der Testcode ist.",
    "test.error.unavailable": "Diese App hat keinen Test-Modus.",
    "test.error.not_test_account": "Testcodes gehen nur mit einem Testkonto dieser App. Deine Verbindung bleibt, wie sie ist.",
    "test.error.expired": "Dieser Testcode ist abgelaufen. Hol dir in deiner App einen neuen.",
    "test.error.rate_limited": "Zu viele Versuche: Warte kurz und versuch es dann noch einmal.",
    "test.error.unreachable": "Die App war nicht erreichbar. Prüf deine Verbindung und versuch es noch einmal.",
    "test.error.revoked": "Die App hat diese Verbindung beendet. Verbinde dich in der App neu und gib dann den Testcode ein.",
    "test.error.provider": "Dieser Test ist für einen Anbieter, den dieser Browser nicht synchronisiert.",
    "test.error.answer": "Die App hat mit einem Test geantwortet, den dieser Browser nicht lesen kann.",
    "test.error.not_kept": "Dieser Browser konnte den Test nicht speichern (ein privates Fenster oder die Festplatte voll?). Versuch es in einem normalen Fenster noch einmal.",
    "test.error.gone": "Diese Frage ist nicht mehr offen. Gib den Testcode noch einmal ein.",
    "test.noticeHcp": "Erfundene Daten aus einem Test-Szenario von {target}, anstelle der Seiten von golf.de. golf.de wird nicht gefragt; „Alles holen“ behält sein Tempo und seine Läufe am Tag.",
    "test.endAskHcp": "Test-Modus beenden? Das erfundene Stammblatt verlässt diesen Browser, und {target} bekommt wieder die Seiten von golf.de. Was dort angekommen ist, bleibt dort; du kannst es in der App löschen.",
    "guard.title": "Anfragen an Trackman",
    "guard.counts": "Letzte Stunde {hour} von {perHour} · letzte 24 Stunden {day} von {perDay}",
    "guard.blocked": "Pause bis {time}.",
    "guard.why": "Nie mehr als ein Mensch, der sich durchs Portal klickt: Grenzen, die sich nicht abschalten lassen.",
    "guard.export": "Protokoll exportieren",
    "connect.title": "Mit einer App verbinden",
    "connect.ask": "Die App unter {host} möchte deine Trackman-Daten.",
    "connect.what": "Golf Stats Sync holt dann aus deinem eigenen Trackman-Konto, wenn der Plan der App es sagt, und schickt es an {host} – nirgendwo sonst hin. Deine Anmeldung bleibt hier.",
    "connect.permission": "Dein Browser fragt einmal, ob die Erweiterung mit {host} sprechen darf.",
    "connect.allow": "Erlauben und verbinden",
    "connect.cancel": "Abbrechen",
    "connect.working": "Verbinde …",
    "connect.done": "Verbunden mit {name}.",
    "connect.next": "Melde dich jetzt im Trackman-Portal an (falls noch nicht) – der Rest läuft von selbst.",
    "connect.close": "Schließen",
    "connect.finished": "Fertig. Du kannst diesen Tab schließen.",
    "connect.denied": "Ohne die Erlaubnis für {host} kann die Erweiterung dorthin nichts schicken.",
    "connect.gone": "Diese Anfrage zum Verbinden ist nicht mehr da. Fang in deiner App noch einmal an.",
    "connect.error.link": "Dieser Link zum Verbinden ist ungültig.",
    "connect.error.provider": "Diese App will Daten eines Launch Monitors, die diese Version nicht holen kann.",
    "connect.error.code": "Der Code ist abgelaufen oder schon benutzt. Fang in deiner App noch einmal an.",
    "connect.error.unreachable": "Die App war nicht erreichbar. Versuch es gleich noch einmal.",
    "connect.error.refused": "Die App hat das Verbinden abgelehnt.",
    "connect.error.rate_limited": "Die App bat, kurz zu warten. Versuch es in ein paar Minuten noch einmal.",
    "connect.error.answer": "Die App hat unerwartet geantwortet.",
    "connect.askHcp": "Die App unter {host} möchte dein Stammblatt von golf.de.",
    "connect.whatHcp": "Golf Stats Sync liest dann mit, wenn du dein Stammblatt auf golf.de öffnest, und schickt Neues an {host} – nirgendwo sonst hin. Deine Anmeldung bleibt bei golf.de.",
    "connect.nextHcp": "Öffne jetzt dein History Sheet auf golf.de (angemeldet wie immer): die Erweiterung liest mit.",
    "connect.openHcp": "History Sheet auf golf.de öffnen",
    "hcp.title": "Stammblatt (golf.de)",
    "hcp.connected": "Verbunden mit {name}",
    "hcp.how": "Öffne golf.de angemeldet und tippe dort auf „Alles holen“: Die Erweiterung öffnet History Sheet, Scoring Record und Ergebnislisten, liest mit und schickt Neues.",
    "hcp.fetchAllMore": "Es macht Pausen zwischen den Seiten und bedient nur die Seite von golf.de: Es fragt golf.de selbst nichts.",
    "more.how": "So geht’s",
    "hcp.open": "History Sheet öffnen",
    "hcp.seen": "{seen} Ergebnisse auf golf.de gesehen, {fresh} noch nicht geschickt.",
    "hcp.seenNone": "Auf golf.de noch nichts gesehen.",
    "hcp.auto": "Von selbst schicken (ein paar Sekunden nach der letzten Seite)",
    "hcp.autoFetch": "Von selbst alles holen, wenn die App sagt, es ist fällig (höchstens einmal am Tag, in einem Tab im Hintergrund, nur solange du bei golf.de angemeldet bist)",
    "hcp.send": "Jetzt schicken",
    "hcp.sending": "Schicke …",
    "hcp.last": "{when}: {what}",
    "hcp.brought": "{count} neu oder ergänzt",
    "hcp.nothing": "nichts Neues",
    "hcp.notDue": "die App wollte gerade nichts",
    "hcp.failed": "hat nicht geklappt: {error}",
    "hcp.other": "Ein anderes golf.de-Konto als das, das {name} verbunden hat: dorthin geht nichts.",
    "hcp.waiting": "Öffne einmal „Mein Bereich“ auf golf.de, damit die Erweiterung weiß, wessen Stammblatt es ist.",
    "hcp.signedOut": "golf.de sagt, du bist dort nicht angemeldet.",
    "hcp.changed": "golf.de sieht anders aus, als diese Version es kennt: davon wurde nichts gelesen. Bitte aktualisiere die Erweiterung.",
    "hcp.disconnect": "Trennen",
    "hcp.disconnectAsk": "Von {name} trennen? Von deinem Stammblatt geht dann nichts mehr dorthin; was dort ist, bleibt.",
    "line.label": "Golf Stats Sync",
    "line.fresh": "{seen} Ergebnisse gesehen · {fresh} neu für {name}",
    "line.freshAuto": "{seen} Ergebnisse gesehen · {fresh} neu – gehen gleich an {name}",
    "line.all": "{seen} Ergebnisse gesehen · {name} hat alle",
    "line.none": "liest mit für {name}",
    "line.waiting": "öffne einmal „Mein Bereich“, damit es weiß, wessen Stammblatt das ist",
    "line.other": "ein anderes golf.de-Konto als das von {name} – es geht nichts hin",
    "line.sending": "schicke an {name} …",
    "line.failed": "konnte nicht schicken ({error}) – beim nächsten Seitenaufruf wieder",
    "line.signedOut": "bei golf.de nicht angemeldet",
    "line.changed": "diese Seite sieht anders aus als erwartet – nichts gelesen",
    "line.partChanged": "ein Teil von golf.de sah anders aus als erwartet und blieb weg",
    "line.partChangedIn": "ein Teil von golf.de ({parts}) sah anders aus als erwartet und blieb weg",
    "line.part.results": "Ergebnislisten",
    "line.part.GetScoringRecords": "Scoring Record",
    "line.part.GetHandicapHistorySheet": "History Sheet",
    "line.part.GetMemberDetails": "Kontodaten",
    "line.part.card": "Scorekarten",
    "line.scoringSkipped": "Scoring Record nicht gefunden – ausgelassen",
    "line.cardsTaken": "{count} Scorekarten übergeben",
    "line.limit": "Alles holen lief heute oft genug – wieder ab {time}",
    "line.limitTomorrow": "Alles holen lief heute oft genug – wieder morgen ab {time}",
    "line.cardsOf": "{have} von {total} Turnieren mit Scorekarte gelesen",
    "line.done": "Fertig: alles bei {name} – {seen} Ergebnisse",
    "line.doneCards": "Fertig: alles bei {name} – {seen} Ergebnisse, alle {cards} Scorekarten",
    "line.cardsLeftOut": "{count} Scorekarten ausgelassen",
    "line.cardsWhy.no_card": "nicht rechtzeitig gezeigt",
    "line.cardsWhy.out_of_sight": "nicht ganz im Bild",
    "line.cardsWhy.no_picture": "Bild nicht aufgenommen",
    "line.cardsWhy.late": "Bild nicht rechtzeitig aufgenommen",
    "line.cardsWhy.refused": "von der App nicht genommen",
    "line.listsLeftOut": "{count} Ergebnislisten ausgelassen",
    "line.changedWhat": "(Antwort: {what})",
    "line.send": "Schicken",
    "line.hide": "Ausblenden",
    "pair.hcpNeedsExtension": "Das Stammblatt auf golf.de mitzulesen braucht die Browser-Erweiterung (Chrome, Edge oder Firefox am Computer).",
    "link.title": "Golf Stats Sync",
    "link.notInstalled": "Golf Stats Sync hat sich auf diesem Handy nicht geöffnet – vielleicht ist es noch nicht installiert.",
    "link.open": "Golf Stats Sync öffnen",
    "link.installAndroid": "Golf Stats Sync installieren (Android)",
    "link.installIos": "Golf Stats Sync auf dem iPhone (im Test)",
    "link.again": "Ist es installiert, geh zurück in deine App und tippe dort noch einmal auf den Knopf.",
    "link.computerSync": "Jetzt holen geht in Golf Stats Sync auf deinem Handy oder in der Browser-Erweiterung am Computer: Öffne diesen Link auf dem Handy.",
    "link.computerSignin": "Deine Anmeldung an eine App weitergeben geht auf dem Handy, in Golf Stats Sync: starte es in dieser App auf deinem Handy.",
    "link.forwarding": "Weiter zur Seite zum Verbinden …",
    "link.invalid": "Diese Seite wurde ohne gültigen Link geöffnet. Fang in deiner App noch einmal an.",
    "pair.title": "Golf Stats Sync verbinden",
    "pair.looking": "Suche die Browser-Erweiterung …",
    "pair.extension": "Die Erweiterung übernimmt – bestätige im Tab daneben.",
    "pair.paired": "Verbunden mit {name}. Du kannst diese Seite schließen.",
    "pair.handedOver": "Die Erweiterung hat im Tab daneben übernommen. Du kannst diese Seite schließen.",
    "pair.failed": "Das hat nicht geklappt: {why}",
    "pair.invalid": "Diese Seite wurde ohne gültigen Link zum Verbinden geöffnet. Fang in deiner App noch einmal an.",
    "pair.noExtension": "Zum Verbinden braucht es die Browser-Erweiterung.",
    "pair.install": "Erweiterung installieren",
    "pair.waiting": "Installiere sie und lass diese Seite offen – sie verbindet von selbst.",
    "pair.waitOver": "Diese Seite wartet nicht mehr. Inzwischen installiert? Lade die Seite neu.",
    "pair.notInStores": "Noch nicht in den Stores der Browser: siehe die Anleitung zur Installation.",
    "pair.otherBrowser": "In diesem Browser läuft die Erweiterung nicht: Öffne diesen Link in Chrome, Edge oder Firefox am Computer.",
    "pair.copy": "Link kopieren",
    "pair.copied": "Kopiert. Der Link gilt zehn Minuten.",
    "pair.copyFailed": "Kopieren ging nicht: Kopier die Adresse aus der Adresszeile.",
    "pair.phone": "Am Handy verbindet Golf Stats Sync in seiner App.",
    "web.title": "Golf Stats Sync – von Hand",
    "web.intro": "Ohne Erweiterung: Hol deine Daten hier, solange diese Seite offen ist, schick sie an eine verbundene App oder speichere sie als Datei. Alles bleibt in diesem Browser.",
    "web.extensionBetter": "Mit der Browser-Erweiterung läuft das im Hintergrund.",
    "web.bookmarkHow": "Zieh diesen Knopf in deine Lesezeichenleiste. Klick ihn dann im Trackman-Portal an, während du angemeldet bist: Er kopiert deinen Schlüssel.",
    "web.bookmark": "Trackman-Schlüssel holen",
    "web.pasteLabel": "Trackman-Schlüssel einfügen",
    "web.pasteButton": "Diesen Schlüssel nehmen",
    "web.keyInvalid": "Das ist kein Trackman-Schlüssel.",
    "web.keyExpired": "Dieser Schlüssel ist abgelaufen; hol einen neuen aus dem Portal.",
    "web.keyRejected": "Du hast gesagt, dieses Konto ist nicht deins. Melde dich im Portal mit deinem eigenen an.",
    "web.keyRejectedUndo": "Es ist doch meins",
    "web.fileTitle": "Als Datei",
    "web.fileNew": "Neue Daten als Datei",
    "web.fileHistory": "Nächstes Stück der älteren Historie",
    "web.fileDone": "Gespeichert: {what}.",
    "web.fileNothing": "Nichts Neues für eine Datei.",
    "web.fileHow": "Eine Datei im offenen Format olmd/1 – Apps, die es annehmen, haben dafür einen Import.",
    "home.how": "Deine App plant, wann; die Erweiterung holt direkt hier aus deinem eigenen Trackman-Konto und übergibt die Daten. Kein Server dazwischen, deine Anmeldung bleibt hier.",
    "home.manual": "Ohne Erweiterung, von Hand",
    "home.spec": "Das offene Format und die API für Apps",
    "footer.source": "Open Source (MIT)",
    "footer.help": "Hilfe",
    "wizard.progress": "Schritt {index} von {total}",
    "wizard.label.signin": "Anmelden",
    "wizard.label.account": "Konto",
    "wizard.label.load": "Erste Daten",
    "wizard.label.done": "Fertig",
    "wizard.yourApp": "deiner App",
    "wizard.unconfirmed.sign_in": "Noch nicht mit {target} verbunden – bei {service} anmelden",
    "wizard.unconfirmed.confirm": "Noch nicht mit {target} verbunden – Konto bestätigen",
    "wizard.title.signin": "Bei {service} anmelden",
    "wizard.title.account": "Ist das dein {service}-Konto?",
    "wizard.title.load": "Deine Daten werden geholt …",
    "wizard.title.loadDone": "Fertig – deine Daten werden geholt …",
    "wizard.title.loadHcp": "Deine Ergebnisse …",
    "wizard.title.done": "Fertig",
    "wizard.brought": "{sessions} Sessions, {rounds} Runden geholt",
    "wizard.broughtNone": "In deinem Konto ist noch nichts zu holen.",
    "wizard.broughtResults": "{results} Ergebnisse an {target} geschickt",
    "wizard.more": "Ältere Daten kommen nach und nach – noch etwa {left} Sessions.",
    "wizard.moreSoon": "Ältere Daten kommen nach und nach.",
    "wizard.complete": "Deine Historie ist vollständig.",
    "wizard.hcpWaiting": "Öffne dein Stammblatt auf golf.de: Was du öffnest, geht an {target}.",
    "wizard.hcpMore": "Weitere Ergebnisse kommen, wann immer du weitere Seiten deines Stammblatts öffnest.",
    "wizard.back": "Zurück zu {target}",
    "wizard.backHint": "Du kannst jetzt zurück zu {target}; der Rest kommt von selbst.",
    "wizard.backHintWeb": "Du kannst jetzt zurück zu {target}. Der Rest kommt, solange diese Seite offen ist.",
    "wizard.cancel": "Verbindung mit {target} abbrechen",
    "wizard.newest": "Neueste Aktivität am {date}",
    "wizard.newestAt": "Neueste Aktivität am {date} in {place}",
    "wizard.hcpIndex": "Handicap-Index {index}, Stand {date}",
    "wizard.hcpNamed": "golf.de hat ein Konto genannt, ohne seinen Handicap-Index.",
    "wizard.hcpRejected": "Alles klar: Von diesem Konto wird nichts geschickt. Melde dich bei golf.de ab und mit deinem eigenen Konto an.",
    "wizard.label.service": "Dienst",
    "wizard.title.pairStart": "In deiner App starten",
    "wizard.pairStartHow": "Eine Verbindung beginnt in der App, die deine Daten bekommen soll, nicht hier: Öffne sie und tippe dort auf „Verbinden“. Sie bringt dich von selbst hierher zurück.",
    "wizard.pairWhat": "Deine Daten gehen dann an {host} – nirgendwo sonst hin.",
    "wizard.title.service": "Mit {target} verbinden",
    "wizard.connectLm": "Launch Monitor verbinden",
    "wizard.connectHcp": "Stammblatt verbinden",
    "wizard.serviceLm": "Launch Monitor",
    "wizard.serviceHcp": "Stammblatt",
    "wizard.serviceMore": "Weitere Launch Monitore folgen.",
    "wizard.signinHow": "Melde dich dort an – die Erweiterung übernimmt den Rest.",
    "connections.title": "Verbindungen",
    "connections.new": "Neue Verbindung",
    "connections.none": "Noch nichts verbunden.",
    "connections.back": "Alle Verbindungen",
    "connections.open": "Details",
    "connections.titleAccount": "{service} · {account}",
    "connections.targets": "an {targets}",
    "connections.noApp": "mit keiner App verbunden",
    "connections.state.setup": "Noch nicht fertig – weiter",
    "connections.state.running": "läuft",
    "connections.state.history": "lädt Historie",
    "connections.state.expired": "abgelaufen – erneut anmelden",
    "connections.state.other": "anderes Konto angemeldet",
    "connections.state.failed": "letzter Abruf fehlgeschlagen",
    "connections.state.test": "Test-Modus",
    "connections.state.ended": "Nicht mehr mit {target} verbunden – dort neu verbinden",
    "connections.state.outdated": "Update nötig",
    "line.confirm": "noch nicht mit {name} verbunden – Konto bestätigen",
    "line.confirmButton": "Bestätigen",
    "line.rejected": "nicht dein Konto – an {name} geht nichts",
    "line.fetchAll": "Alles holen",
    "line.cardsHint": "Mit den Scorekarten: erst oben auf das Symbol von Golf Stats Sync tippen, dann Alles holen",
    "line.stop": "Abbrechen",
    "line.runStart": "holt alles für {name} – History Sheet …",
    "line.runHistory": "holt alles für {name} – History Sheet, {done} von {total}",
    "line.runScoring": "holt alles für {name} – Scoring Record …",
    "line.runLists": "holt alles für {name} – Ergebnisliste {done} von {total}",
    "line.runCards": "holt alles für {name} – Scorekarte {done} von {total}",
    "line.runToCards": "holt alles für {name} – schickt, dann die Scorekarten …",
    "line.progress": "Wie weit Alles holen ist",
    "line.runStopped.signed_out": "abgebrochen: bei golf.de nicht mehr angemeldet",
    "line.runStopped.other_account": "abgebrochen: ein anderes golf.de-Konto ist angemeldet",
    "line.runStopped.changed_page": "abgebrochen: golf.de hat nicht wie erwartet geantwortet – was schon gelesen ist, geht an {name}",
    "line.runStopped.interrupted": "unterbrochen – was schon gelesen ist, geht an {name}",
    "line.again": "Tippe auf „Alles holen“, um weiterzumachen.",
    "event.take": "In {name} übernehmen",
    "event.taking": "Wird in {name} übernommen …",
    "event.new": "In deinen Kalender in {name} übernommen.",
    "event.known": "Schon in deinem Kalender in {name}.",
    "event.updated": "In deinem Kalender in {name} aktualisiert.",
    "event.kept": "Was du dort geändert hast, bleibt.",
    "event.error.changed_page": "Diese Seite kann ich nicht lesen – golf.de hat sie wohl geändert. Nichts gesendet.",
    "event.error.no_pairing": "Nicht mehr mit {name} verbunden.",
    "event.error.not_offered": "{name} nimmt keine Turniere an.",
    "event.error.account_inactive": "Dein Konto in {name} ist gerade nicht freigeschaltet – nichts übernommen.",
    "event.error.ended": "Die Verbindung mit {name} ist beendet – verbinde golf.de in {name} neu.",
    "event.error.rate_limited": "Genug Turniere für den Moment – in {minutes} Min. wieder.",
    "event.error.calendar_full": "Dein Kalender in {name} nimmt keine Termine mehr an.",
    "event.error.too_old": "Das Turnier liegt für {name} zu lange zurück.",
    "event.error.too_far_ahead": "Das Turnier liegt für {name} zu weit in der Zukunft.",
    "event.error.refused": "{name} hat das Turnier nicht angenommen.",
    "event.error.unreachable": "{name} ist gerade nicht erreichbar – versuch es später nochmal.",
    "event.error.failed": "Das hat nicht geklappt – versuch es nochmal.",
    "hcp.fetchAllLimit": "Alles holen lief heute oft genug; morgen wieder.",
    "pro.title": "Weltrangliste (OWGR, Rolex)",
    "pro.service": "Weltrangliste",
    "pro.how": "Öffne deine eigene Seite der Weltrangliste (OWGR bei den Herren, Rolex Rankings bei den Damen) und tippe unten in der Zeile auf „Schicken“. Nur, was sie zeigt, geht an {target}.",
    "pro.howMore": "Es liest nur, was die Seite dir zeigt – Rang, Punkte, Turniere – und fragt die Seite selbst nichts.",
    "pro.find": "Such dort nach deinem Namen und öffne deine Seite.",
    "pro.openOwgr": "OWGR öffnen",
    "pro.openRolex": "Rolex Rankings öffnen",
    "pro.connected": "Verbunden mit {name}",
    "pro.none": "Noch nichts geschickt.",
    "pro.last.sent": "{when}: {site} geschickt, {count} Turniere",
    "pro.last.not_due": "{when}: {site} – die App wollte gerade nichts",
    "pro.last.other_player": "{when}: {site} – die App fragt, ob die Seite deine ist",
    "pro.last.rejected": "{when}: {site} – nicht geschickt, du hast gesagt, die Seite ist nicht deine",
    "pro.last.other_account": "{when}: {site} – die App hat eine andere Seite dieser Rangliste verbunden: nichts geschickt",
    "pro.last.failed": "{when}: {site} – hat nicht geklappt: {error}",
    "pro.question": "Diese Seite der {site} ist für „{name}“, und {targets} kennt dich unter einem anderen Namen. Ist das deine Seite?",
    "pro.questionWhy": "Nur deine eigene Seite: die Rangliste von jemand anderem darf nicht in deine App.",
    "pro.yes": "Ja, das bin ich",
    "pro.no": "Nein",
    "pro.disconnect": "Trennen",
    "pro.disconnectAsk": "Von {name} trennen? Von deiner Weltrangliste geht dann nichts mehr dorthin; was dort ist, bleibt.",
    "proLine.ready": "Golf Stats Sync: diese Seite an {targets} schicken",
    "proLine.send": "Schicken",
    "proLine.reading": "Lese die Seite …",
    "proLine.sent": "An {targets} geschickt.",
    "proLine.notDue": "{targets} wollte gerade nichts.",
    "proLine.ask": "{targets} fragt, ob das deine Seite ist.",
    "proLine.answer": "Antworten",
    "proLine.rejected": "Nicht geschickt: du hast gesagt, die Seite ist nicht deine.",
    "proLine.otherAccount": "{targets} hat eine andere Seite dieser Rangliste verbunden: nichts geschickt.",
    "proLine.changed": "Die Seite sieht anders aus, als Golf Stats Sync sie kennt: davon wurde nichts gelesen. Bitte aktualisiere die Erweiterung.",
    "proLine.failed": "Hat nicht geklappt: {error}. Versuch es etwas später noch einmal.",
    "tourLine.running": "Hole deine Turniere: {done} von {total} …",
    "tourLine.limit": "Alles holen ist heute oft genug gelaufen; morgen wieder.",
    "runLine.running": "Hole alles für dich: Schritt {done} von {total} …",
    "runLine.busy": "Alles holen läuft schon in einem anderen Tab und geht dort weiter.",
    "runLine.stopped.changed_page": "Alles holen abgebrochen: die Seite sah anders aus als erwartet. Was bis dahin gelesen war, wurde geschickt.",
    "runLine.stopped.no_answer": "Alles holen abgebrochen: die Seite hat nicht geantwortet. Was bis dahin gelesen war, wurde geschickt.",
    "runLine.stopped.other_player": "Alles holen abgebrochen: die Seite eines anderen Spielers ging auf. Es wurde nichts geschickt.",
    "seasonLine.otherTour": "Diese Tour liest Golf Stats Sync nicht: davon wurde nichts gelesen.",
    "seasonLine.nothing": "Auf dieser Seite gibt es noch nichts zu schicken: kein beendetes Turnier und kein Stand.",
    "ocsLine.noResults": "Diese Seite zeigt keine Ergebnisse der Saison: nichts zu schicken. Wähle eine Saison mit Turnieren.",
    "ocsLine.oomRead": "Platz {rank} der Order of Merit gelesen: er geht mit, wenn du dein Profil schickst.",
    "ocsLine.oomMissing": "Du stehst nicht in dieser Order of Merit (oder nicht in der dieser Saison): davon wurde nichts gelesen.",
    "alpsLine.pickRecord": "Wähle unter Select Report „This Season record“: dort stehen deine Runden. „Results“ bringt das Par dazu, „Order of Merit“ deinen Rang.",
    "alpsLine.fetchAll": "Tippe auf „Alles holen“: es wählt die Berichte unter Select Report für dich (deine Runden, das Par, deinen Rang). Oder wähle sie selbst.",
    "alpsLine.read": "{count} Turniere mit Runden gelesen{more}. Schick sie, oder wähle vorher noch einen Bericht.",
    "alpsLine.withPar": ", mit Par",
    "alpsLine.withRank": ", Rang {rank}",
    "wizard.connectPro": "Weltrangliste verbinden",
    "wizard.servicePro": "Weltrangliste",
    "pair.proNeedsExtension": "Deine Seite der Weltrangliste wird in deinem Browser gelesen: dafür braucht es die Browser-Erweiterung (Chrome, Edge oder Firefox am Computer).",
    "shape.title": "Entwicklerwerkzeuge: Form eines Portals aufzeichnen",
    "shape.intro": "Für einen weiteren Launch Monitor: zeichnet nur die Form des Datenverkehrs eines Portals auf, für jemanden, der entwickelt – nie Anmeldung, Name oder Zahlen. Nichts wird verschickt.",
    "shape.whatIsInTitle": "Was in der Datei steht",
    "shape.portal": "Portal",
    "shape.start": "Aufnahme starten",
    "shape.starting": "Startet …",
    "shape.recording": "Aufnahme auf {portal} seit {time}: {calls} Aufrufe an {addresses} Adressen gesehen.",
    "shape.howTo": "Im Tab des Portals: anmelden, falls es fragt, deine Sessions öffnen, eine Session, darin blättern, eine ältere, ein Video abspielen, wenn es eins gibt. Dann hier beenden.",
    "shape.oldTabs": "Tabs des Portals, die schon vor dem Start offen waren, werden erst nach dem Neuladen aufgezeichnet.",
    "shape.nothingYet": "Noch nichts gesehen. Ist das Portal im Tab offen, der aufging? Lade ihn einmal neu, wenn er schon offen war.",
    "shape.full": "Die Aufnahme ist voll: Beende sie und speichere die Datei.",
    "shape.openPortal": "{portal} wieder öffnen",
    "shape.stop": "Aufnahme beenden",
    "shape.stopped": "Aufgezeichnet auf {portal}: {calls} Aufrufe an {addresses} Adressen.",
    "shape.empty": "Es wurde nichts aufgezeichnet. Starte neu, öffne das Portal im Tab, der aufgeht, und klick dich durch, bevor du beendest.",
    "shape.whatIsIn": "Die Adressen, die das Portal aufgerufen hat (IDs und alles Persönliche durch Platzhalter ersetzt), die Namen von Feldern, Parametern, Kopfzeilen und Cookies, Typen, Längen und nach außen gerundete Zahlenbereiche; von HTML-Seiten die Tags, die Namen von Attributen, wohin Links und Formulare führen und die Kopfzellen von Tabellen; von Downloads Adresse, Typ, Größe, Muster des Dateinamens und die Kopfzeile einer CSV; von Videos Adresse, Typ, Codecs, Länge, Bildgröße, die Varianten und Teile eines Streams und ob die Adresse signiert aussieht (das Verfahren und wie lange sie galt, nie die Signatur). Was nicht drinsteht: keine Anmeldung, kein Text einer Seite, kein Token, kein Cookie-Wert, kein Name, keine E-Mail-Adresse, keine deiner Zahlen – kurze Werte nur, wo du sie unten ankreuzt.",
    "shape.candidates": "Kurze Werte, die sich wiederholen (etwa Schlägernamen, Einheiten). Sie helfen, die Daten eines Portals zuzuordnen; kreuz ein Feld nur an, wenn seine Werte nichts über dich sagen.",
    "shape.noCandidates": "Keine kurzen, wiederkehrenden Werte zum Hinzufügen.",
    "shape.candidate": "{field} bei {endpoint}: {values}",
    "shape.preview": "Die Datei, so wie sie gespeichert wird",
    "shape.read": "Ich habe die Datei gelesen.",
    "shape.save": "Datei speichern",
    "shape.saved": "Als {name} in deinen Downloads gespeichert.",
    "shape.discard": "Aufnahme verwerfen",
    "shape.new": "Neue Aufnahme",
    "shape.interrupted": "Die Aufnahme auf {portal} wurde abgebrochen (der Browser wurde geschlossen oder die Erweiterung aktualisiert oder neu geladen). Starte eine neue.",
    "shape.error.no_permission": "Der Browser hat den Zugriff auf {portal} nicht erlaubt. Ohne ihn lässt sich nichts aufzeichnen: Starte neu und erlaube ihn.",
    "shape.error.unknown_portal": "Dieses Portal steht nicht auf der Liste.",
    "shape.error.register_failed": "Die Aufnahme konnte nicht starten: Der Browser hat das Mitlesen auf den Seiten des Portals abgelehnt. Lade die Erweiterung neu und versuch es noch einmal.",
    "shape.error.already_recording": "Es läuft schon eine Aufnahme: Beende sie zuerst.",
    "shape.error.not_recording": "Es läuft keine Aufnahme.",
    "shape.error.storage_failed": "Die Aufnahme ließ sich nicht im Speicher des Browsers halten. Schließ ein paar Tabs und versuch es noch einmal.",
    "shape.error.save_failed": "Die Datei ließ sich nicht speichern: {reason}. Versuch es noch einmal oder prüfe, ob Downloads erlaubt sind.",
    "shape.error.preview_failed": "Aus dieser Aufnahme ließ sich keine Datei machen ({reason}). Verwirf sie und nimm neu auf.",
    "shape.error.other": "Das hat nicht geklappt: {reason}. Schließ diese Seite, öffne sie neu und versuch es noch einmal.",
    "shape.downloads": "Auch die Downloads festhalten, die das Portal startet (woher sein Export kommt). Der Browser fragt noch einmal; festgehalten werden nur die des Portals: Adresse, Typ, Größe, Namensmuster.",
    "shape.recordingDownloads": "Downloads von {count} Arten gesehen.",
    "shape.recordingMedia": "Videos von {count} Arten gesehen.",
    "shape.downloadsOff": "Die eigenen Downloads des Browsers wurden nicht festgehalten (beim Start nicht angekreuzt oder nicht erlaubt); Dateien, die das Portal selbst macht, schon.",
    "shape.header": "Kopfzeile von {file} hinzufügen: Wähl die gespeicherte Datei. Nur ihre erste Zeile kommt hinein, nach der Regel für Tabellenköpfe; gelesen wird sie hier im Browser.",
    "shape.headerEmpty": "ihre erste Zeile ist leer",
    "shape.error.no_download": "Dieser Download ist nicht mehr in der Aufnahme. Nimm neu auf.",
    "shape.error.header_failed": "Die Datei ließ sich nicht lesen ({reason}). Wähl sie noch einmal.",
    "pair.gspro": "GSPro auf diesem PC",
    "pair.gsproAbout": "Liest GSPros eigene Dateien auf diesem PC – ohne Installation.",
    "gspro.title": "GSPro auf diesem PC",
    "gspro.unofficial": "Inoffiziell: nicht mit GSPro verbunden. Golf Stats Sync liest nur GSPros Dateien in den Ordnern, die du wählst, hier auf diesem PC, und ändert sie nie.",
    "gspro.noPicker": "Das braucht Chrome oder Edge auf dem Computer, auf dem GSPro läuft.",
    "gspro.pair.title": "1. Verbinden",
    "gspro.pair.ask": "GSPro auf diesem PC mit deiner App ({host}) verbinden?",
    "gspro.pair.button": "Verbinden",
    "gspro.pair.done": "Verbunden mit {name}.",
    "gspro.pair.none": "Noch nicht verbunden. Fang in deiner App an: Launch-Monitor-Daten, an diesem Computer verbinden.",
    "gspro.pair.failed": "Das hat nicht geklappt: {why}",
    "gspro.folders.title": "2. Deine zwei GSPro-Ordner",
    "gspro.folders.gspro": "GSPro-Ordner (mit GSPro.db)",
    "gspro.folders.gsproHint": "Meist C:\\GSProV1: der Ordner, in dem GSPro installiert ist.",
    "gspro.folders.runtime": "Laufzeit-Ordner von GSPro (für Runden)",
    "gspro.folders.runtimeHint": "Tipp im Auswahlfenster oben in die Adresszeile %USERPROFILE%\\AppData\\LocalLow, drück Enter und wähl dort den Ordner GSPro.",
    "gspro.folders.pick": "Ordner wählen",
    "gspro.folders.change": "Anderen wählen",
    "gspro.folders.allow": "Lesen wieder erlauben",
    "gspro.folders.allowHint": "Wähl „Bei jedem Besuch zulassen“: Beim nächsten Mal liest die Seite von selbst.",
    "gspro.folders.found": "Gefunden: {file}",
    "gspro.folders.notFound": "{file} ist nicht in diesem Ordner. Wähl den Ordner, in dem es liegt.",
    "gspro.folders.refused": "Der Browser hat diesen Ordner nicht erlaubt: {why}",
    "gspro.check.title": "3. Prüfen",
    "gspro.check.about": "Wie deine GSPro-Dateien aufgebaut sind – ohne Schläge, Zeiten oder Namen. Kopier es und schick es an den, der dir beim Einrichten hilft.",
    "gspro.check.show": "Prüfung anzeigen",
    "gspro.check.copy": "Kopieren",
    "gspro.check.copied": "Kopiert.",
    "gspro.check.copyFailed": "Kopieren ging nicht: Markier den Text und kopier ihn.",
    "gspro.check.missing": "Es fehlt: {what}. Gesendet wird nichts, bis es da ist.",
    "gspro.units.title": "4. Einheiten",
    "gspro.units.ask": "Welche Einheiten zeigt GSPro? Vergleich mit deinem letzten Range-Schlag.",
    "gspro.units.newest": "Dein letzter Range-Schlag in der Datei: Carry {carry}, Ballspeed {speed}, Schläger {club}.",
    "gspro.units.noShot": "Noch kein Range-Schlag in der Datei: Schlag einen auf GSPros Range und lies dann neu.",
    "gspro.units.distance": "Weiten",
    "gspro.units.speed": "Geschwindigkeiten",
    "gspro.units.yd": "Yards",
    "gspro.units.m": "Meter",
    "gspro.units.mph": "mph",
    "gspro.units.kmh": "km/h",
    "gspro.units.mps": "m/s",
    "gspro.units.suggested": "Vorschlag aus deinen Dateien; bitte mit GSPro vergleichen.",
    "gspro.units.confirm": "Passt zu GSPro",
    "gspro.units.confirmed": "Einheiten: {distance}, {speed}.",
    "gspro.units.change": "Ändern",
    "gspro.preview.title": "5. Vor dem ersten Senden",
    "gspro.preview.range": "{sessions} Range-Sessions mit {shots} Schlägen.",
    "gspro.preview.session": "{date}: {shots} Schläge ({clubs}), Carry {from}–{to} m",
    "gspro.preview.open": "Eine laufende Session ({rows} Schläge) geht, sobald sie vorbei ist.",
    "gspro.preview.rounds": "{count} Runden bereit.",
    "gspro.preview.round": "{course}: {holes} Löcher, {score} Schläge",
    "gspro.preview.roundRunning": "Eine Runde läuft: Sie geht, sobald sie vorbei ist.",
    "gspro.preview.noRounds": "Runden kommen ab der nächsten Runde, die du bei offenem Tab spielst.",
    "gspro.preview.send": "An {name} senden",
    "gspro.run.title": "Läuft",
    "gspro.run.keepOpen": "Lass diesen Tab beim Spielen offen: Er liest mit und sendet, was neu ist.",
    "gspro.run.sendNow": "Jetzt senden",
    "gspro.run.closeSession": "Range-Session beendet",
    "gspro.run.endRound": "Runde beenden",
    "gspro.run.roundRunning": "Runde läuft: Sie geht, sobald sie vorbei ist.",
    "gspro.run.sending": "Sende …",
    "gspro.run.sent": "Gesendet um {time}: {sessions} Sessions und {rounds} Runden neu.",
    "gspro.run.notDue": "Noch nichts fällig; die Seite schaut von selbst wieder.",
    "gspro.run.busy": "Ein anderes Gerät sendet gerade; die Seite versucht es später.",
    "gspro.run.disconnected": "Deine App hat die Verbindung beendet. Fang in deiner App neu an.",
    "gspro.run.otherAccount": "Deine App ist mit einem anderen GSPro verbunden. Trenn dort zuerst.",
    "gspro.run.failed": "Senden ging gerade nicht ({why}); die Seite versucht es wieder.",
    "gspro.run.history": "Ältere Range-Historie: noch etwa {left} Sessions.",
    "gspro.run.readFailed": "GSPro.db ließ sich gerade nicht lesen; die Seite versucht es wieder.",
    "gspro.run.notReady": "Noch nicht bereit zum Senden: {what}."
  };

  // packages/browser/src/i18n.ts
  function pickLang(languages) {
    for (const l of languages ?? []) {
      const base = l.toLowerCase().split("-")[0];
      if (base === "de") return "de";
      if (base === "en") return "en";
    }
    return "en";
  }
  var OWN = {
    foresight: {
      "app.unofficial.trackman": "app.unofficial.foresight",
      "key.noneHint": "fsx.key.noneHint",
      "key.expiredHint": "fsx.key.expiredHint"
    }
  };
  function named(text2, service) {
    return text2.replace(/Trackman-/g, `${service.replace(/ /g, "-")}-`).replace(/Trackman/g, service);
  }
  function translator(lang2, service) {
    const dict = lang2 === "de" ? de : en;
    const own = service && service.id !== "trackman" ? OWN[service.id] ?? {} : null;
    return (key, vars = {}) => {
      const k = own?.[key] ?? key;
      let text2 = dict[k] ?? en[k] ?? k;
      if (own && service) text2 = named(text2, service.name);
      return text2.replace(/\{(\w+)\}/g, (m, name) => name in vars ? String(vars[name]) : m);
    };
  }
  var locale = (lang2) => lang2 === "de" ? "de-DE" : "en-GB";
  function formatDate(ms2, lang2) {
    return new Intl.DateTimeFormat(locale(lang2), { day: "numeric", month: "short", year: "numeric" }).format(ms2);
  }
  function formatDateTime(ms2, lang2) {
    return new Intl.DateTimeFormat(locale(lang2), { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" }).format(ms2);
  }
  function formatTime(ms2, lang2) {
    return new Intl.DateTimeFormat(locale(lang2), { hour: "2-digit", minute: "2-digit" }).format(ms2);
  }
  function formatWhen(ms2, now, lang2) {
    const a = new Date(ms2);
    const b = new Date(now);
    const sameDay = a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
    return sameDay ? formatTime(ms2, lang2) : formatDateTime(ms2, lang2);
  }

  // packages/browser/src/view.ts
  function resultText(r, t2) {
    if (!r || r.sessions === 0 && r.rounds === 0 && r.round_shots === 0) {
      return t2("result.nothing") + (r?.duplicates ? t2("result.duplicates", { duplicates: r.duplicates }) : "");
    }
    return t2("result.some", { sessions: r.sessions, shots: r.shots, rounds: r.rounds }) + (r.duplicates ? t2("result.duplicates", { duplicates: r.duplicates }) : "");
  }
  function noticeText(n, t2, lang2) {
    const until = n.until ? Date.parse(n.until) : NaN;
    if (n.code === "guard_limit" && Number.isFinite(until)) return t2("notice.guard_limit_until", { time: formatTime(until, lang2) });
    const key = `notice.${n.code}`;
    return t2(key);
  }
  var ERRORS = /* @__PURE__ */ new Set(["unreachable", "unavailable", "rate_limited", "too_large", "invalid_batch", "bad_answer", "provider_unknown", "test_data"]);
  function errorText(code, t2) {
    return t2(`error.${code && ERRORS.has(code) ? code : "error"}`);
  }
  function lastText(e, t2, lang2, now) {
    const l = e.last;
    if (!l) return null;
    let what;
    switch (l.status) {
      case "synced":
        what = resultText(l.result, t2);
        break;
      case "not_due":
        what = t2("last.not_due", { name: e.name });
        break;
      case "busy":
        what = busyText(l.holder, t2, lang2);
        break;
      case "other_account":
        what = t2("last.other_account", { name: e.name });
        break;
      case "told_expired":
        what = t2("last.told_expired", { name: e.name });
        break;
      case "outdated":
        what = t2("last.outdated", { name: e.name });
        break;
      case "cancelled":
        what = t2("last.cancelled");
        break;
      case "failed":
        what = t2("last.failed", { error: errorText(l.error, t2) });
        break;
      default:
        return null;
    }
    const at = Date.parse(l.at);
    const line = t2("pairing.last", { when: Number.isFinite(at) ? formatWhen(at, now, lang2) : "–", what });
    if (!e.aside) return line;
    const asideAt = Date.parse(e.aside.at);
    return `${line} · ${t2("pairing.last", { when: Number.isFinite(asideAt) ? formatWhen(asideAt, now, lang2) : "–", what: busyText(e.aside.holder, t2, lang2) })}`;
  }
  function busyText(holder, t2, lang2) {
    const kind = holder?.kind;
    if (kind !== "extension" && kind !== "web" && kind !== "companion" && kind !== "embedded") return t2("last.busy");
    const who2 = t2(`last.who.${kind}`);
    const since = holder?.since ? Date.parse(holder.since) : NaN;
    return Number.isFinite(since) ? t2("last.busy_since", { who: who2, time: formatTime(since, lang2) }) : t2("last.busy_who", { who: who2 });
  }
  function historyText(e, t2) {
    if (e.history?.done === true && e.last_synced_at) return t2("pairing.history.done");
    if (e.history?.done === false && e.history.older === false) return t2("pairing.history.gaps");
    if (e.history?.done === false) return t2("pairing.history.more");
    return null;
  }

  // packages/browser/src/wizard.ts
  var WIZARD_STEPS = ["service", "signin", "account", "load", "done"];
  function wizardOf(f) {
    const step = f.chosen === false ? "service" : !f.confirmed ? f.signedIn && f.asking ? "account" : "signin" : f.first === "through" ? "done" : "load";
    const at = WIZARD_STEPS.indexOf(step);
    return {
      step,
      index: at + 1,
      total: WIZARD_STEPS.length,
      // The last step is done once it is reached: nothing is left to do there.
      steps: WIZARD_STEPS.map((id, i) => ({ id, state: i < at || step === "done" && i === at ? "done" : i === at ? "current" : "todo" })),
      // Before the pairing there is no app to be "not yet connected" with.
      unconfirmed: f.confirmed || step === "service" ? null : step === "account" ? "confirm" : "sign_in"
    };
  }
  function wizardLines(v, f, t2, w) {
    const target = w.target ?? t2("wizard.yourApp");
    const vars = { service: w.service, target };
    const titles = {
      // No app asked yet: where to start. An app asks: connect with it (by its address: any page can ask).
      service: () => w.target ? t2("wizard.title.service", vars) : t2("wizard.title.pairStart"),
      signin: () => t2("wizard.title.signin", vars),
      account: () => t2("wizard.title.account", vars),
      // A launch monitor's player is done with the yes: the rest comes by itself (LMS-AS-4). golf.de's results come only
      // once its pages are opened, and a first fetch that failed waits for the player too.
      load: () => t2(f.kind === "hcp" ? "wizard.title.loadHcp" : f.first === "failed" ? "wizard.title.load" : "wizard.title.loadDone"),
      done: () => t2("wizard.title.done")
    };
    const title = titles[v.step]();
    const after = v.step === "load" || v.step === "done";
    let brought = null;
    if (after && f.brought) {
      if ("results" in f.brought) brought = t2("wizard.broughtResults", { results: f.brought.results, target });
      else if (f.brought.sessions + f.brought.rounds > 0) brought = t2("wizard.brought", { sessions: f.brought.sessions, rounds: f.brought.rounds });
      else if (f.first === "through") brought = t2("wizard.broughtNone");
    } else if (after && f.first === "through" && f.kind === "lm") brought = t2("wizard.broughtNone");
    let more = null;
    if (after && f.first === "through") {
      if (f.kind === "hcp") more = t2("wizard.hcpMore");
      else if (typeof f.more === "number" && f.more > 0) more = t2("wizard.more", { left: f.more });
      else if (f.more === true || f.more === 0) more = t2("wizard.moreSoon");
      else if (f.more === false) more = t2("wizard.complete");
    }
    return {
      progress: t2("wizard.progress", { index: v.index, total: v.total }),
      labels: v.steps.map((s) => t2(`wizard.label.${s.id}`)),
      title,
      unconfirmed: v.unconfirmed ? t2(`wizard.unconfirmed.${v.unconfirmed}`, vars) : null,
      brought,
      more
    };
  }
  function stepParts(step, f, s = {}) {
    const out = [];
    const add2 = (on, ...p) => {
      if (on) out.push(...p);
    };
    const lm = f.kind === "lm";
    switch (step) {
      case "service":
        return out;
      case "signin":
        add2(true, "banner");
        add2(s.trouble, "trouble");
        add2(!s.trouble && s.signin === "button", "signinHow");
        add2(s.switchAccount, "switch");
        add2(s.signin, "signin");
        add2(s.forget, "forget");
        add2(lm && s.testCode, "testCode");
        add2(lm, "unofficial");
        add2(s.cancel, "cancel");
        return out;
      case "account":
        add2(s.named !== false, "who", "answer");
        add2(s.named === false, "whoFailed", "retry");
        add2(s.confirming, "checking");
        return out;
      case "load":
        add2(f.first === "failed", "failed");
        add2(!lm && f.first === "waiting", "waitingHow");
        add2(lm && f.first === "failed", "fetch");
        add2(!lm && f.first !== "running", "signin");
        add2(!lm && s.fresh && f.first !== "running", "send");
        add2(true, "progress");
        add2(lm && f.first !== "failed", "back");
        add2(s.cancel && !out.includes("back"), "cancel");
        return out;
      case "done":
        return ["progress", "back"];
    }
  }
  function statusSituation(s, f, o) {
    const k = s.key;
    const test2 = !!f.test;
    const rejected = k.state === "none" && s.rejected;
    const out = {
      trouble: !test2 && (k.state === "expired" || k.state === "other" || rejected),
      switchAccount: !test2 && o.client === "extension" && o.switchAccount && (k.state === "other" || rejected),
      forget: !test2 && k.state === "other",
      testCode: o.testCode,
      named: test2 || k.state !== "confirm" || !!k.who,
      confirming: o.confirming,
      cancel: !test2 && !!o.target && s.pairings.filter((p) => !p.test).length === 1
    };
    if (o.client === "extension") out.signin = "button";
    else if (o.signinBox) out.signin = "box";
    return out;
  }
  function targetOf(names2) {
    const distinct = [...new Set(names2)];
    return distinct.length === 1 ? distinct[0] : null;
  }
  function whoLine(activities, t2, lang2) {
    if (!activities) return null;
    if (activities.count === 0) return t2("confirm.noActivities");
    const at = activities.last ? Date.parse(activities.last) : NaN;
    if (!Number.isFinite(at)) return null;
    const date = formatDate(at, lang2);
    return activities.place ? t2("wizard.newestAt", { date, place: activities.place }) : t2("wizard.newest", { date });
  }
  var through = (p) => !!p.last_synced_at || p.last?.status === "not_due" || p.last?.status === "busy";
  function factsOfStatus(s, busy2 = /* @__PURE__ */ new Set()) {
    if (s.testAsking) return { kind: "lm", test: true, signedIn: true, asking: true, confirmed: false, first: "waiting", brought: null, more: null };
    const account = factsOfAccount(s, busy2);
    if (account) return account;
    const tests = s.pairings.filter((p) => !!p.test);
    if (!tests.length) return null;
    return { ...firstData(tests, s.running, busy2), kind: "lm", test: true, signedIn: true, asking: false, confirmed: true };
  }
  function firstData(list2, running, busy2) {
    const done2 = list2.some(through);
    const now = list2.some((p) => busy2.has(p.id) || running.includes(p.id));
    const best = list2.reduce((a, b) => (b.brought?.sessions ?? 0) + (b.brought?.rounds ?? 0) > (a.brought?.sessions ?? 0) + (a.brought?.rounds ?? 0) ? b : a);
    const failed = !done2 && list2.some((p) => p.last?.status === "failed");
    return {
      first: done2 ? "through" : now ? "running" : failed ? "failed" : "waiting",
      brought: best.brought ? { sessions: best.brought.sessions, rounds: best.brought.rounds } : null,
      more: best.history?.done === true || best.history?.older === false ? false : best.history?.done === false ? typeof best.left === "number" ? best.left : true : null
    };
  }
  function factsOfAccount(s, busy2 = /* @__PURE__ */ new Set()) {
    const real = s.pairings.filter((p) => !p.test);
    if (!real.length) return null;
    const k = s.key.state;
    if (real.some(through) && k !== "ready" && k !== "confirm") return null;
    return { ...firstData(real, s.running, busy2), kind: "lm", signedIn: k === "confirm" || k === "ready", asking: k === "confirm", confirmed: k === "ready" };
  }
  function factsOfOffer(_state, kind) {
    return { kind, chosen: false, signedIn: false, asking: false, confirmed: false, first: "waiting", brought: null, more: null };
  }
  function serviceChoices(kind, services, t2, own) {
    if (services.length === 1) {
      const one2 = services[0];
      return [{ id: one2.id, label: own ?? t2(kind === "hcp" ? "wizard.connectHcp" : kind === "pro" ? "wizard.connectPro" : "wizard.connectLm") }];
    }
    return services.map((x) => ({ id: x.id, label: x.name }));
  }

  // packages/browser/src/connections.ts
  function connectionState(f) {
    if (f.test) return "test";
    if (f.outdated) return "outdated";
    if (f.setup) return "setup";
    if (f.signIn === "expired") return "expired";
    if (f.signIn === "other") return "other";
    if (f.failed) return "failed";
    return f.history ? "history" : "running";
  }
  function connectionsOfStatus(s, busy2 = /* @__PURE__ */ new Set()) {
    const out = [];
    const real = s.pairings.filter((p) => !p.test);
    if (real.length) {
      const facts = factsOfAccount(s, busy2);
      const k = s.key.state;
      out.push({
        id: "lm",
        kind: "lm",
        service: s.provider.name,
        account: k === "ready" ? s.player ?? null : null,
        targets: names(real),
        state: connectionState({
          setup: !!facts && wizardOf(facts).step !== "done",
          test: false,
          signIn: k === "other" || real.some((p) => p.other_account) ? "other" : k === "ready" || k === "confirm" ? "ok" : "expired",
          failed: real.some((p) => p.last?.status === "failed"),
          // Only gaps (spec 1.21.0): nothing older comes, so it runs.
          history: real.some((p) => p.history?.done === false && p.history.older !== false),
          outdated: real.some((p) => lastOutdated(p.last, s.version))
        })
      });
    }
    for (const p of s.pairings.filter((x) => !!x.test)) {
      out.push({ id: `test:${p.id}`, kind: "lm", service: s.provider.name, account: p.test.player, targets: [p.name], state: "test" });
    }
    return out;
  }
  function names(pairings) {
    return [...new Set(pairings.map((p) => p.name))];
  }
  var TONE = { setup: "warn", running: "ok", history: "busy", expired: "warn", other: "warn", failed: "warn", test: "test", ended: "warn", outdated: "warn" };
  function connectionLine(c, t2) {
    return {
      title: c.account ? t2("connections.titleAccount", { service: c.service, account: c.account }) : c.service,
      // An ended pairing names its app in the state ("no longer connected with …"): not a second time as where data goes.
      targets: c.state === "ended" ? "" : c.targets.length ? t2("connections.targets", { targets: c.targets.join(", ") }) : t2("connections.noApp"),
      state: t2(`connections.state.${c.state}`, { target: c.targets.join(", ") }),
      tone: TONE[c.state]
    };
  }
  function sortConnections(list2) {
    const rank = (c) => TONE[c.state] === "warn" ? 0 : c.state === "test" ? 2 : 1;
    return [...list2].sort((a, b) => rank(a) - rank(b));
  }

  // packages/browser/src/blobs.ts
  var DB = "glmsync";
  var STORE = "blobs";
  function done(req) {
    return new Promise((resolve, reject) => {
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error ?? new Error("IndexedDB failed."));
    });
  }
  var IdbBlobs = class {
    constructor(name = DB) {
      this.name = name;
    }
    name;
    db = null;
    open() {
      if (!this.db) {
        this.db = new Promise((resolve, reject) => {
          let req;
          try {
            if (typeof indexedDB === "undefined") throw new Error("No IndexedDB here.");
            req = indexedDB.open(this.name, 1);
          } catch (e) {
            reject(e instanceof Error ? e : new Error(String(e)));
            return;
          }
          req.onupgradeneeded = () => {
            if (!req.result.objectStoreNames.contains(STORE)) req.result.createObjectStore(STORE);
          };
          req.onsuccess = () => {
            const db = req.result;
            db.onversionchange = () => {
              db.close();
              this.db = null;
            };
            resolve(db);
          };
          req.onerror = () => reject(req.error ?? new Error("IndexedDB could not be opened."));
          req.onblocked = () => reject(new Error("IndexedDB is blocked by another tab."));
        });
        this.db.catch(() => {
          this.db = null;
        });
      }
      return this.db;
    }
    async run(mode, fn) {
      const db = await this.open();
      const tx = db.transaction(STORE, mode);
      const result = done(fn(tx.objectStore(STORE)));
      const finished = new Promise((resolve, reject) => {
        tx.oncomplete = () => resolve();
        tx.onerror = () => reject(tx.error ?? new Error("IndexedDB failed."));
        tx.onabort = () => reject(tx.error ?? new Error("IndexedDB aborted (full?)."));
      });
      const [value] = await Promise.all([result, finished]);
      return value;
    }
    async get(name) {
      const v = await this.run("readonly", (s) => s.get(name));
      return typeof v === "string" ? v : null;
    }
    async set(name, text2) {
      await this.run("readwrite", (s) => s.put(text2, name));
    }
    async remove(name) {
      await this.run("readwrite", (s) => s.delete(name));
    }
  };

  // packages/browser/src/download.ts
  function download(name, text2, type = "application/json") {
    const url = URL.createObjectURL(new Blob([text2], { type }));
    const a = document.createElement("a");
    a.href = url;
    a.download = name;
    a.rel = "noopener";
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 3e4);
  }
  function logName(now) {
    return `glmsync-guard-log-${new Date(now).toISOString().slice(0, 10)}.json`;
  }

  // packages/browser/src/render.ts
  function h(tag, attrs = {}, ...children) {
    const el = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
    for (const c of children) {
      if (c === null || c === void 0 || c === false) continue;
      el.append(typeof c === "string" ? document.createTextNode(c) : c);
    }
    return el;
  }
  function fill(el, ...children) {
    el.replaceChildren(...children.filter((c) => c !== null && c !== void 0 && c !== false));
  }
  function button(label, onClick, attrs = {}) {
    const b = h("button", { type: "button", ...attrs }, label);
    b.addEventListener("click", onClick);
    return b;
  }
  function renderStatus(root, s, c, a) {
    const { t: t2, lang: lang2, now } = c;
    const refocus = keepFocus(root);
    const parts = [];
    const facts = factsOfStatus(s, c.busy);
    const view2 = facts ? wizardOf(facts) : null;
    if (view2 && view2.step !== "done" && c.memory) c.memory.walked = true;
    const update = updatePart(s, c, a);
    const wizard = !update && view2 && facts && (view2.step !== "done" || c.memory?.walked) ? { view: view2, facts } : null;
    if (wizard && wizard.view.step !== "done") {
      fill(root, statusWizard(s, wizard.view, wizard.facts, c, a));
      refocus();
      return;
    }
    parts.push(...endedNotes(s.ended, t2, lang2, a.clearEnded));
    if (update) parts.push(update);
    if (wizard) parts.push(statusWizard(s, wizard.view, wizard.facts, c, a));
    const k = s.key;
    const real = s.pairings.filter((p) => !p.test);
    if (real.length || k.state === "ready" || k.state === "confirm") {
      const key = [h("h2", {}, t2("key.title"))];
      if (k.state === "confirm") {
        key.push(confirmPart(s, c, a));
      } else if (k.state === "ready") {
        if (c.confirmed) key.push(h("p", { class: "note", "data-test": "confirmed", role: "status" }, t2("confirm.done")));
        key.push(h("p", { "data-test": "key-ready" }, k.until === null || !Number.isFinite(k.until) ? t2("key.readyOpen") : t2("key.ready", { date: formatDateTime(k.until, lang2) })));
        key.push(h("div", { class: "row" }, button(t2("key.forget"), a.forgetKey, { class: "link" })));
      } else {
        key.push(...signInPart(s, c, a));
      }
      parts.push(h("section", { class: "key" }, ...key));
    }
    const targets = [h("h2", {}, t2("pairings.title"))];
    if (!s.pairings.length) targets.push(h("p", { class: "muted", "data-test": "no-pairings" }, t2("pairings.none")));
    for (const p of s.pairings) {
      const fetching = c.busy.has(p.id) || s.running.includes(p.id);
      const last2 = lastText(p, t2, lang2, now);
      const notice = p.last?.notice ? noticeText(p.last.notice, t2, lang2) : null;
      const history2 = historyText(p, t2);
      targets.push(
        h(
          "div",
          { class: "pairing", "data-test": "pairing", "data-id": p.id },
          h("h3", {}, t2("pairing.connected", { name: p.name }), " ", h("span", { class: "muted small" }, p.host)),
          h("p", { "data-test": "last" }, last2 ?? t2("pairing.never")),
          notice ? h("p", { class: "note warn", "data-test": "notice" }, notice) : null,
          p.other_account && !p.test ? h("p", { class: "note warn" }, t2("last.other_account", { name: p.name })) : null,
          history2 ? h("p", { class: "muted small", "data-test": "history" }, history2) : null,
          p.test ? testCard(p.id, p.name, p.test, c, a) : null,
          c.asking === p.id ? h(
            "div",
            { class: "note warn" },
            t2("pairing.disconnectAsk", { name: p.name }),
            h(
              "div",
              { class: "row" },
              button(t2("pairing.disconnect"), () => a.disconnect(p.id), { class: "primary", "data-test": "disconnect-yes" }),
              button(t2("connect.cancel"), () => a.askDisconnect(null))
            )
          ) : h(
            "div",
            { class: "row" },
            button(fetching ? t2("pairing.fetching") : t2("pairing.fetchNow"), () => a.fetchNow(p.id), {
              class: "primary",
              "data-test": "fetch-now",
              // A pairing in test mode fetches from its scenario, with or without a sign-in.
              ...fetching || s.key.state !== "ready" && !p.test ? { disabled: "" } : {}
            }),
            button(t2("pairing.disconnect"), () => a.askDisconnect(p.id), { class: "link", "data-test": "disconnect" })
          )
        )
      );
    }
    parts.push(h("section", { class: "targets" }, ...targets));
    if (s.counts) {
      const g = s.counts;
      const blocked = g.blocked_until ? Date.parse(g.blocked_until) : NaN;
      parts.push(
        h(
          "section",
          { class: "guard" },
          h("h2", {}, t2("guard.title")),
          h("p", { "data-test": "counts" }, t2("guard.counts", { hour: g.hour, perHour: g.limits.per_hour, day: g.day, perDay: g.limits.per_day })),
          Number.isFinite(blocked) ? h("p", { class: "note" }, t2("guard.blocked", { time: formatTime(blocked, lang2) })) : null,
          h("p", { class: "muted small" }, t2("guard.why")),
          h("div", { class: "row" }, button(t2("guard.export"), a.exportLog, { class: "link", "data-test": "export-log" }))
        )
      );
    }
    parts.push(h("p", { class: "muted small unofficial" }, t2("app.unofficial.trackman")));
    fill(root, ...parts);
    refocus();
  }
  function updatePart(s, c, a) {
    const names2 = [...new Set(s.pairings.filter((p) => !p.test && lastOutdated(p.last, s.version)).map((p) => p.name))];
    if (!names2.length) return null;
    const { t: t2 } = c;
    const checking = c.updating === "checking";
    return h(
      "section",
      { class: "update", "data-test": "update" },
      h("p", { class: "note warn" }, t2(c.client === "web" ? "update.web" : "update.extension", { target: names2.join(", ") })),
      a.update ? h("div", { class: "row" }, button(checking ? t2("update.checking") : t2("update.button"), a.update, { class: "primary", "data-test": "update-now", ...checking ? { disabled: "" } : {} })) : null,
      c.updating === "none" ? h("p", { class: "muted small", role: "status", "data-test": "update-none" }, t2("update.none")) : null,
      c.updating === "failed" ? h("p", { class: "note warn", role: "alert", "data-test": "update-failed" }, t2("update.failed")) : null
    );
  }
  function keepFocus(root) {
    const el = document.activeElement;
    if (!(el instanceof HTMLInputElement || el instanceof HTMLTextAreaElement) || !root.contains(el)) return () => void 0;
    const [from2, to] = [el.selectionStart, el.selectionEnd];
    return () => {
      if (!el.isConnected || document.activeElement === el) return;
      el.focus();
      try {
        if (from2 !== null && to !== null) el.setSelectionRange(from2, to);
      } catch {
      }
    };
  }
  function endedNotes(ended, t2, lang2, ok) {
    return ended.map((f) => {
      const at = Date.parse(f.at);
      return h(
        "div",
        { class: "note warn", "data-test": "ended" },
        t2(f.why === "disconnected" ? "ended.disconnected" : "ended.revoked", { name: f.name, date: Number.isFinite(at) ? formatDate(at, lang2) : "" }),
        " ",
        button(t2("ended.ok"), ok, { class: "link" })
      );
    });
  }
  function signInPart(s, c, a) {
    const { t: t2 } = c;
    const k = s.key;
    const out = [];
    const [line, hint] = k.state === "expired" ? ["key.expired", "key.expiredHint"] : k.state === "other" ? ["key.other", "key.otherHint"] : ["key.none", "key.noneHint"];
    const switching = c.client === "extension" && !!a.switchAccount && (k.state === "other" || k.state === "none" && s.rejected);
    out.push(h("p", { class: k.state === "none" ? "" : "note warn", "data-test": `key-${k.state}` }, t2(line)));
    if (switching && k.state === "none") out.push(h("p", { class: "note", "data-test": "rejected" }, t2("confirm.rejected")));
    if (c.client === "extension" || k.state === "other") out.push(h("p", { class: "muted" }, t2(hint)));
    if (switching) {
      out.push(h("div", { class: "row" }, button(t2("key.switch"), () => a.switchAccount?.(), { class: "primary", "data-test": "switch-account" }), button(t2("key.openPortal"), a.openPortal, { "data-test": "open-portal" })));
      out.push(h("p", { class: "muted small" }, t2("key.switchHint")));
    } else if (c.client === "extension") {
      out.push(h("div", { class: "row" }, button(t2("key.openPortal"), a.openPortal, { class: "primary", "data-test": "open-portal" })));
    } else if (c.signinSlot) out.push(c.signinSlot);
    if (k.state === "other") out.push(h("div", { class: "row" }, button(t2("key.forget"), a.forgetKey, { class: "link" })));
    else if (c.testSlot) out.push(c.testSlot);
    return out;
  }
  function confirmPart(s, c, a) {
    const { t: t2, lang: lang2 } = c;
    const k = s.key;
    if (k.state !== "confirm") return h("div", {});
    const w = k.who;
    const facts = w ? whoLine(w.activities, t2, lang2) : null;
    const wait2 = c.confirming ? { disabled: "" } : {};
    return h(
      "div",
      { class: "confirm", "data-test": "confirm" },
      h("h3", {}, t2("confirm.title")),
      w ? h("p", { class: "who" }, w.player ?? t2("confirm.noName")) : null,
      facts ? h("p", { class: "muted" }, facts) : null,
      k.error ? h("p", { class: "note warn" }, t2(k.error === "guard" ? "confirm.guard" : "confirm.unavailable")) : null,
      h("p", { class: "muted small" }, t2("confirm.why")),
      w ? h(
        "div",
        { class: "row" },
        button(t2("confirm.yes"), () => a.confirm(true), { class: "primary", "data-test": "confirm-yes", ...wait2 }),
        button(t2("confirm.no"), () => a.confirm(false), { "data-test": "confirm-no", ...wait2 })
      ) : h("div", { class: "row" }, button(t2("confirm.retry"), a.retryWho, { "data-test": "confirm-retry" }), button(t2("confirm.no"), () => a.confirm(false))),
      c.confirming ? h("p", { class: "muted", "data-test": "confirm-checking", role: "status" }, t2("confirm.checking")) : null
    );
  }
  function statusWizard(s, view2, facts, c, a) {
    const { t: t2, lang: lang2, now } = c;
    const k = s.key;
    const test2 = !!facts.test;
    const asking2 = s.testAsking;
    const mine = test2 ? s.pairings.filter((p) => !!p.test || p.id === asking2?.id) : s.pairings.filter((p) => !p.test);
    const target = test2 && asking2 ? asking2.target : targetOf(mine.map((p) => p.name));
    const lines = wizardLines(view2, facts, t2, { service: s.provider.name, target });
    const only = mine.length === 1 ? mine[0] : null;
    const situation = statusSituation(s, facts, {
      client: c.client,
      switchAccount: !!a.switchAccount,
      signinBox: !!c.signinSlot,
      testCode: !!c.testSlot,
      confirming: !!(test2 ? c.testConfirming : c.confirming),
      target
    });
    const parts = stepParts(view2.step, facts, situation);
    const has2 = (p) => parts.includes(p);
    const failedPairing = mine.find((x) => x.last?.status === "failed") ?? mine[0];
    const wait2 = situation.confirming ? { disabled: "" } : {};
    const account = [];
    const body = [];
    for (const part of parts) {
      switch (part) {
        case "banner":
          break;
        // the frame's
        case "trouble":
          if (k.state === "expired") body.push(h("p", { class: "note warn", "data-test": "key-expired" }, t2("key.expired")), c.client === "extension" ? h("p", { class: "muted" }, t2("key.expiredHint")) : null);
          else if (k.state === "other") body.push(h("p", { class: "note warn", "data-test": "key-other" }, t2("key.other")), h("p", { class: "muted" }, t2("key.otherHint")));
          else body.push(h("p", { class: "note", "data-test": "rejected" }, t2("confirm.rejected")));
          break;
        case "signinHow":
          body.push(h("p", { "data-test": "key-none" }, t2("wizard.signinHow")));
          break;
        case "switch":
          body.push(h("div", { class: "row" }, button(t2("key.switch"), () => a.switchAccount?.(), { class: "primary", "data-test": "switch-account" })), h("p", { class: "muted small" }, t2("key.switchHint")));
          break;
        case "signin":
          if (situation.signin === "box" && c.signinSlot) body.push(c.signinSlot);
          else body.push(h("div", { class: "row" }, button(t2("key.openPortal"), a.openPortal, { ...has2("switch") ? {} : { class: "primary" }, "data-test": "open-portal" })));
          break;
        case "forget":
          body.push(h("div", { class: "row" }, button(t2("key.forget"), a.forgetKey, { class: "link" })));
          break;
        case "testCode":
          if (c.testSlot) body.push(c.testSlot);
          break;
        case "unofficial":
          body.push(h("p", { class: "muted small unofficial" }, t2("app.unofficial.trackman")));
          break;
        case "who": {
          const w = test2 ? asking2?.who : k.state === "confirm" ? k.who : null;
          const line = w ? whoLine(w.activities, t2, lang2) : null;
          account.push(
            test2 ? h("p", {}, h("span", { class: "badge" }, t2("test.badge"))) : null,
            h("p", { class: "who" }, w?.player ?? t2("confirm.noName")),
            line ? h("p", { class: "muted" }, line) : null,
            test2 && asking2 ? h("p", { class: "muted" }, t2("test.scenario", { name: asking2.name, target: asking2.target })) : null
          );
          break;
        }
        case "answer":
          account.push(
            h(
              "div",
              { class: "row" },
              button(t2("confirm.yes"), () => test2 ? a.confirmTest(true) : a.confirm(true), { class: "primary", "data-test": test2 ? "test-yes" : "confirm-yes", ...wait2 }),
              button(t2("confirm.no"), () => test2 ? a.confirmTest(false) : a.confirm(false), { "data-test": test2 ? "test-no" : "confirm-no", ...wait2 })
            )
          );
          break;
        case "whoFailed":
          account.push(h("p", { class: "note warn" }, t2(k.state === "confirm" && k.error === "guard" ? "confirm.guard" : "confirm.unavailable")));
          break;
        case "retry":
          account.push(h("div", { class: "row" }, button(t2("confirm.retry"), a.retryWho, { "data-test": "confirm-retry" }), button(t2("confirm.no"), () => a.confirm(false))));
          break;
        case "checking":
          account.push(h("p", { class: "muted", "data-test": "confirm-checking", role: "status" }, t2("confirm.checking")));
          break;
        case "failed":
          if (failedPairing) body.push(h("p", { class: "note warn", "data-test": "wizard-failed" }, lastText(failedPairing, t2, lang2, now) ?? ""));
          break;
        case "fetch":
          if (failedPairing) {
            const fetching = c.busy.has(failedPairing.id) || s.running.includes(failedPairing.id);
            body.push(h("div", { class: "row" }, button(fetching ? t2("pairing.fetching") : t2("pairing.fetchNow"), () => a.fetchNow(failedPairing.id), { class: "primary", "data-test": "fetch-now", ...fetching ? { disabled: "" } : {} })));
          }
          break;
        case "progress":
          body.push(...progressLines(lines));
          break;
        case "back":
          body.push(...backPart(t2, target, a.back, c.client === "web"));
          break;
        case "cancel":
          if (only && target) body.push(...cancelPart(only, target, c, a));
          break;
        case "waitingHow":
        case "send":
          break;
      }
    }
    if (account.length) body.unshift(h("div", { class: test2 ? "confirm test" : "confirm", "data-test": test2 ? "test-confirm" : "confirm" }, ...account));
    return wizardFrame(view2, has2("banner") ? lines : { ...lines, unconfirmed: null }, body, facts.first !== "failed");
  }
  function wizardFrame(view2, lines, body, spinning = true, busy2 = false) {
    const spin = busy2 || view2.step === "load" && spinning;
    return h(
      "section",
      { class: "wizard", "data-test": "wizard", "data-step": view2.step },
      lines.unconfirmed ? h("p", { class: "banner", "data-test": "unconfirmed", role: "status" }, lines.unconfirmed) : null,
      h("ol", { class: "steps" }, ...view2.steps.map((st, i) => h("li", { class: st.state, ...st.state === "current" ? { "aria-current": "step" } : {} }, lines.labels[i] ?? ""))),
      h("p", { class: "muted small", "data-test": "wizard-progress" }, lines.progress),
      h("h3", { "data-test": "wizard-title", ...spin ? { class: "spin", role: "status" } : {} }, lines.title),
      ...body
    );
  }
  function progressLines(lines) {
    return [
      lines.brought ? h("p", { class: "brought", "data-test": "wizard-brought" }, lines.brought) : null,
      lines.more ? h("p", { class: "muted", "data-test": "wizard-more" }, lines.more) : null
    ];
  }
  function backPart(t2, target, back, web = false) {
    const name = target ?? t2("wizard.yourApp");
    return [
      back ? h("div", { class: "row" }, button(t2("wizard.back", { target: name }), back, { class: "primary", "data-test": "wizard-back" })) : null,
      h("p", { class: "muted", "data-test": "wizard-back-hint" }, t2(web ? "wizard.backHintWeb" : "wizard.backHint", { target: name }))
    ];
  }
  function cancelPart(only, target, c, a) {
    const { t: t2 } = c;
    if (c.asking === only.id) {
      return [
        h(
          "div",
          { class: "note warn" },
          t2("pairing.disconnectAsk", { name: only.name }),
          h("div", { class: "row" }, button(t2("pairing.disconnect"), () => a.disconnect(only.id), { class: "primary", "data-test": "disconnect-yes" }), button(t2("connect.cancel"), () => a.askDisconnect(null)))
        )
      ];
    }
    return [h("div", { class: "row" }, button(t2("wizard.cancel", { target }), () => a.askDisconnect(only.id), { class: "link", "data-test": "disconnect" }))];
  }
  function offerWizard(c, a) {
    const { t: t2 } = c;
    const facts = factsOfOffer(c.state, c.kind);
    const view2 = wizardOf(facts);
    const target = c.state === "none" ? null : c.host ?? null;
    const lines = wizardLines(view2, facts, t2, { service: c.services[0]?.name ?? "", target });
    const body = [];
    if (c.error) body.push(h("p", { class: "note warn", "data-test": "offer-error", role: "alert" }, c.error));
    if (c.state === "none") body.push(h("p", { "data-test": "offer-start" }, t2("wizard.pairStartHow")));
    else {
      const working = c.state === "working";
      const choices = serviceChoices(c.kind, c.services, t2, c.connectLabel);
      const several = choices.length > 1;
      body.push(
        h("p", { "data-test": "offer-what" }, t2("wizard.pairWhat", { host: c.host ?? "" })),
        several ? h("p", { class: "muted small" }, t2(c.kind === "hcp" ? "wizard.serviceHcp" : c.kind === "pro" ? "wizard.servicePro" : "wizard.serviceLm")) : null,
        h("div", { class: "row services" }, ...choices.map((x) => button(x.label, () => a.choose(x.id), { class: "primary", "data-test": `service-${x.id}`, ...working ? { disabled: "" } : {} }))),
        several && c.kind === "lm" ? h("p", { class: "muted small" }, t2("wizard.serviceMore")) : null,
        working ? h("p", { class: "muted", role: "status", "data-test": "working" }, t2("connect.working")) : h("div", { class: "row" }, button(t2("connect.cancel"), a.cancel, { class: "link", "data-test": "cancel" }))
      );
    }
    return wizardFrame(view2, lines, body, true, c.state === "working");
  }
  function renderConnections(root, list2, c, a) {
    const { t: t2 } = c;
    const row = (x) => {
      const l = connectionLine(x, t2);
      const b = h(
        "button",
        { type: "button", class: "connection", "data-test": "connection", "data-id": x.id, "data-state": x.state },
        h("span", { class: "title" }, l.title),
        h("span", { class: "muted small" }, l.targets),
        h("span", { class: `state ${l.tone}`, "data-test": "connection-state" }, l.state)
      );
      b.addEventListener("click", () => a.open(x.id));
      return h("li", {}, b);
    };
    fill(
      root,
      h(
        "section",
        { class: "connections", "data-test": "connections" },
        h("div", { class: "row" }, button(t2("connections.new"), a.add, { class: "primary", "data-test": "connect-new" })),
        h("h2", {}, t2("connections.title")),
        list2.length ? h("ul", { class: "list" }, ...list2.map(row)) : h("p", { class: "muted", "data-test": "connections-none" }, t2("connections.none"))
      )
    );
  }
  function backLink(t2, onBack) {
    return h("div", { class: "row back" }, button(`‹ ${t2("connections.back")}`, onBack, { class: "link", "data-test": "connections-back" }));
  }
  function testCard(id, target, test2, c, a) {
    const { t: t2, lang: lang2 } = c;
    const g = test2.counts;
    return h(
      "div",
      { class: "note test", "data-test": "test-card" },
      h("p", {}, h("span", { class: "badge" }, t2("test.badge")), " ", t2("test.scenario", { name: test2.name, target })),
      h("p", {}, t2("test.active", { player: test2.player ?? t2("confirm.noName"), date: formatDateTime(test2.at, lang2) })),
      h("p", { class: "muted small" }, t2("test.notice", { target })),
      h("p", { class: "muted small" }, t2("test.until", { date: formatDateTime(Date.parse(test2.valid_until), lang2) })),
      g ? h("p", { class: "muted small", "data-test": "test-counts" }, t2("guard.counts", { hour: g.hour, perHour: g.limits.per_hour, day: g.day, perDay: g.limits.per_day })) : null,
      c.askingEnd === id ? h(
        "div",
        {},
        h("p", {}, t2("test.endAsk", { target })),
        h("div", { class: "row" }, button(t2("test.end"), () => a.endTest(id), { class: "primary", "data-test": "test-end-yes" }), button(t2("connect.cancel"), () => a.askEndTest(null)))
      ) : h("div", { class: "row" }, button(t2("test.end"), () => a.askEndTest(id), { "data-test": "test-end" }))
    );
  }
  function testEntry(root, t2, fetchTest) {
    let open = false;
    let busy2 = false;
    let error = null;
    let chosen = null;
    let last2 = null;
    let drawn = "";
    const input = h("input", { type: "text", autocomplete: "off", autocapitalize: "none", spellcheck: "false", maxlength: "2048", "data-test": "test-code", "aria-label": t2("test.codeLabel"), placeholder: t2("test.codeLabel") });
    const go = async () => {
      const s = last2;
      if (!s || busy2) return;
      const id = chosen ?? (s.pairings.length === 1 ? s.pairings[0]?.id : void 0);
      busy2 = true;
      error = null;
      draw2(true);
      let out;
      try {
        out = await fetchTest(input.value, id);
      } catch {
        out = { ok: false, error: "unreachable" };
      }
      busy2 = false;
      if (out.ok) {
        open = false;
        input.value = "";
      } else error = t2(`test.error.${out.error}`);
      draw2(true);
    };
    input.addEventListener("keydown", (e) => {
      if (e.key === "Enter") void go();
    });
    function draw2(force = false) {
      const s = last2;
      if (!s) return;
      const sig = JSON.stringify([open, busy2, error, chosen, !!s.testAsking, s.pairings.map((p) => [p.id, p.name])]);
      if (!force && sig === drawn) return;
      drawn = sig;
      if (s.testAsking || !s.pairings.length) {
        fill(root);
        return;
      }
      if (!open) {
        const enter = () => {
          open = true;
          draw2(true);
          input.focus();
        };
        fill(root, h("div", { class: "row test-entry" }, button(t2("test.enter"), enter, { class: "link small", "data-test": "test-enter" })));
        return;
      }
      const several = s.pairings.length > 1;
      const pick = (id) => () => {
        chosen = id;
        draw2(true);
      };
      const cancel = () => {
        open = false;
        error = null;
        draw2(true);
      };
      fill(
        root,
        h(
          "div",
          { class: "test-entry", "data-test": "test-entry" },
          h("p", {}, input),
          several ? h(
            "div",
            {},
            h("p", { class: "small" }, t2("test.forWhich")),
            h("div", { class: "row" }, ...s.pairings.map((p) => button(p.name, pick(p.id), { class: chosen === p.id ? "primary" : "", "data-test": "test-for" })))
          ) : null,
          error ? h("p", { class: "note warn", "data-test": "test-error", role: "alert" }, error) : null,
          h(
            "div",
            { class: "row" },
            button(busy2 ? t2("test.fetching") : t2("test.fetch"), () => void go(), { class: "primary", "data-test": "test-fetch", ...busy2 || several && !chosen ? { disabled: "" } : {} }),
            button(t2("connect.cancel"), cancel, { class: "link", "data-test": "test-cancel" })
          )
        )
      );
    }
    return {
      update(s) {
        last2 = s;
        if (chosen && !s.pairings.some((p) => p.id === chosen)) chosen = null;
        draw2();
      },
      /** What went wrong after the question (the yes couldn't start the test): said where the code was typed. */
      fail(e) {
        open = true;
        error = t2(`test.error.${e}`);
        draw2(true);
      }
    };
  }

  // apps/web/src/storage.ts
  var PageStorage = class {
    fallback = new MemoryStorage();
    area() {
      try {
        return globalThis.localStorage ?? null;
      } catch {
        return null;
      }
    }
    async get(key) {
      try {
        const a = this.area();
        return a ? a.getItem(key) : this.fallback.get(key);
      } catch {
        return this.fallback.get(key);
      }
    }
    async set(key, value) {
      try {
        const a = this.area();
        if (a) a.setItem(key, value);
        else await this.fallback.set(key, value);
      } catch {
        await this.fallback.set(key, value);
      }
    }
    async remove(key) {
      try {
        this.area()?.removeItem(key);
      } catch {
      }
      await this.fallback.remove(key);
    }
  };

  // apps/web/src/texts.ts
  var lang = pickLang(navigator.languages);
  var t = translator(lang);
  function texts(titleKey) {
    document.documentElement.lang = lang;
    document.title = t(titleKey);
    for (const el of document.querySelectorAll("[data-t]")) el.textContent = t(el.dataset.t);
  }
  var $ = (id) => document.getElementById(id);

  // apps/web/src/common.ts
  var storage = new PageStorage();
  var client = new BrowserClient({
    storage,
    vault: storage,
    kind: "web",
    name: "Golf Stats Sync web app",
    version: "0.1.0",
    // A test scenario (test mode) can be far larger than localStorage takes: IndexedDB of this address.
    blobs: new IdbBlobs()
  });

  // apps/web/src/app.ts
  texts("web.title");
  var listView = $("list");
  var listRoot = $("connections");
  var newView = $("new");
  var detail = $("detail");
  var panel = $("status");
  var keyBox = $("key");
  keyBox.remove();
  var fileBox = $("file");
  var busy = /* @__PURE__ */ new Set();
  var asking = null;
  var askingEnd = null;
  var testConfirming = false;
  var last = null;
  var keyMessage = null;
  var fileMessage = "";
  var confirming = false;
  var memory = { walked: false };
  var view = location.hash === "#connect" ? "detail" : "list";
  if (location.hash) window.history.replaceState(null, "", location.pathname + location.search);
  var first = true;
  function show(next) {
    view = next;
    fill($("new-steps"), view === "new" ? offerWizard({ t, state: "none", kind: "lm", services: [] }, { cancel: () => show("list"), choose: () => void 0 }) : null);
    listView.hidden = view !== "list";
    newView.hidden = view !== "new";
    detail.hidden = view !== "detail";
    if (last) draw(last);
  }
  for (const el of [newView, detail]) fill(el.querySelector(".back-link"), backLink(t, () => show("list")));
  var testRoot = h("div", {});
  var entry = testEntry(testRoot, t, async (code, id) => {
    const out = await client.fetchTest(code, id);
    await refresh();
    return out;
  });
  async function refresh() {
    try {
      last = await client.status();
    } catch {
      return;
    }
    draw(last);
  }
  function draw(s) {
    if (first && s.testAsking) view = "detail";
    first = false;
    listView.hidden = view !== "list";
    newView.hidden = view !== "new";
    detail.hidden = view !== "detail";
    const notes = endedNotes(s.ended, t, lang, () => void client.clearEnded().then(refresh));
    renderConnections(listRoot, sortConnections(connectionsOfStatus(s, busy)), { t }, { add: () => show("new"), open: () => show("detail") });
    if (notes.length) listRoot.prepend(...notes);
    drawKey(s);
    renderStatus(panel, s, { t, lang, now: Date.now(), busy, client: "web", asking, askingEnd, testConfirming, confirming, memory, signinSlot: keyBox, testSlot: testRoot }, actions);
    const step = panel.querySelector('[data-test="wizard"]')?.getAttribute("data-step");
    fileBox.hidden = !!step && step !== "done" || !s.pairings.some((p) => !p.test) && s.key.state !== "ready";
    drawFile(s);
    entry.update(s);
  }
  var LOOK_MS = 5 * 6e4;
  var historyTimer = null;
  async function planHistory() {
    if (historyTimer !== null) clearTimeout(historyTimer);
    historyTimer = null;
    let at = null;
    try {
      at = await client.nextBackfill();
    } catch {
      at = null;
    }
    if (at === null) return;
    const wait2 = Math.min(LOOK_MS, Math.max(1e3, at - Date.now()));
    historyTimer = setTimeout(() => void history(), wait2);
  }
  async function history() {
    historyTimer = null;
    try {
      const running = client.run("backfill");
      void refresh();
      await running;
    } catch {
    } finally {
      await refresh();
      void planHistory();
    }
  }
  function drawKey(s) {
    if (s.key.state === "ready" || s.key.state === "confirm") {
      fill(keyBox);
      return;
    }
    const mark = h("a", { class: "button bookmarklet", "data-test": "bookmarklet" }, t("web.bookmark"));
    mark.setAttribute("href", "javascript:%22use%20strict%22%3B(()%3D%3E%7Bvar%20q%3D%22ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789%2B%2F%22%3Bfunction%20E(e)%7Blet%20t%3De.replace(%2F-%2Fg%2C%22%2B%22).replace(%2F_%2Fg%2C%22%2F%22).replace(%2F%3D%2B%24%2F%2C%22%22)%3Bif(!%2F%5E%5BA-Za-z0-9%2B%2F%5D*%24%2F.test(t)%7C%7Ct.length%254%3D%3D%3D1)return%20null%3Blet%20r%3D%5B%5D%2Cn%3D0%2Ci%3D0%3Bfor(let%20s%20of%20t)n%3Dn%3C%3C6%7Cq.indexOf(s)%2Ci%2B%3D6%2Ci%3E%3D8%26%26(i-%3D8%2Cr.push(n%3E%3Ei%26255))%3Breturn%20M(r)%7Dfunction%20M(e)%7Blet%20t%3D%22%22%3Bfor(let%20r%3D0%3Br%3Ce.length%3B)%7Blet%20n%3De%5Br%5D%2Ci%3D0%2Cs%3D0%3Bif(n%3C128)%5Bi%2Cs%5D%3D%5B0%2Cn%5D%3Belse%20if(n%3E%3D194%26%26n%3C224)%5Bi%2Cs%5D%3D%5B1%2Cn%2631%5D%3Belse%20if(n%3E%3D224%26%26n%3C240)%5Bi%2Cs%5D%3D%5B2%2Cn%2615%5D%3Belse%20if(n%3E%3D240%26%26n%3C245)%5Bi%2Cs%5D%3D%5B3%2Cn%267%5D%3Belse%20return%20null%3Bfor(let%20u%3D1%3Bu%3C%3Di%3Bu%2B%2B)%7Blet%20p%3De%5Br%2Bu%5D%3Bif(p%3D%3D%3Dvoid%200%7C%7C(p%26192)!%3D%3D128)return%20null%3Bs%3Ds%3C%3C6%7Cp%2663%7Dif(i%3D%3D%3D2%26%26s%3C2048%7C%7Ci%3D%3D%3D3%26%26(s%3C65536%7C%7Cs%3E1114111)%7C%7Cs%3E%3D55296%26%26s%3C%3D57343)return%20null%3Bt%2B%3DString.fromCodePoint(s)%2Cr%2B%3Di%2B1%7Dreturn%20t%7Dfunction%20x(e)%7Bif(typeof%20e!%3D%22string%22)return%20null%3Blet%20t%3De.split(%22.%22)%5B1%5D%3Bif(!t%7C%7Ct.length%3E16384)return%20null%3Blet%20r%3DE(t)%3Bif(r%3D%3D%3Dnull)return%20null%3Btry%7Blet%20n%3DJSON.parse(r)%3Breturn%20n%26%26typeof%20n%3D%3D%22object%22%26%26!Array.isArray(n)%3Fn%3Anull%7Dcatch%7Breturn%20null%7D%7Dvar%20O%3D%2F%5E%5B%5Cw-%5D%2B%5C.%5B%5Cw-%5D%2B%5C.%5B%5Cw-%5D*%24%2F%2Cz%3D%2F(%5E%7C%5B.%2F%5D)trackmangolf%5C.com(%5C%2F%7C%24%7C%3A)%2F%2CI%3D16384%2CX%3D6%3Bfunction%20h(e%2Ct)%7Bif(typeof%20e!%3D%22string%22%7C%7Ce.length%3EI%7C%7C!O.test(e))return%20null%3Blet%20n%3Dx(e)%3F.exp%3Breturn%20typeof%20n!%3D%22number%22%7C%7C!Number.isFinite(n)%7C%7Cn*1e3%3C%3Dt%3Fnull%3An*1e3%7Dfunction%20y(e)%7Blet%20t%3Dx(e)%3F.iss%3Breturn%20typeof%20t%3D%3D%22string%22%26%26z.test(t)%7Dfunction%20D(e%2Ct)%7Blet%20r%3Dh(e%2Ct)%3Breturn%20r%3D%3D%3Dnull%3F0%3A(y(e)%3F1e14%3A0)%2Br%7Dfunction%20H(e%2Ct)%7Blet%20r%3D0%2Cn%3Dnull%3Bfor(let%20i%20of%20e)%7Blet%20s%3DD(i%2Ct)%3Bs%3Er%26%26(r%3Ds%2Cn%3Di)%7Dreturn%20n%7Dfunction%20f(e%2Ct%3D0%2Cr%3D%5B%5D)%7Bif(t%3EX%7C%7Cr.length%3E1e4)return%20r%3Bif(typeof%20e%3D%3D%22string%22)%7Br.push(e)%3Blet%20n%3De.charAt(0)%3Bif((n%3D%3D%3D%22%7B%22%7C%7Cn%3D%3D%3D%22%5B%22)%26%26e.length%3C1e6)try%7Bf(JSON.parse(e)%2Ct%2B1%2Cr)%7Dcatch%7B%7D%7Delse%20if(e%26%26typeof%20e%3D%3D%22object%22)for(let%20n%20of%20Object.values(e))f(n%2Ct%2B1%2Cr)%3Breturn%20r%7Dfunction%20w(e)%7Bif(typeof%20e!%3D%22string%22)return%20null%3Blet%20t%3D%2F%5EBearer%5Cs%2B(%5CS%2B)%5Cs*%24%2Fi.exec(e)%3Breturn%20t%3Ft%5B1%5D%3Anull%7Dfunction%20L(e)%7Breturn%20e.split(%22%3B%22).map(t%3D%3Et.split(%22%3D%22).slice(1).join(%22%3D%22)).map(t%3D%3E%7Btry%7Breturn%20decodeURIComponent(t.trim())%7Dcatch%7Breturn%20t.trim()%7D%7D).filter(Boolean)%7Dvar%20N%3D%22https%3A%2F%2Fportal.trackmangolf.com%22%2Cj%3D%60%24%7BN%7D%2F%60%3Bvar%20U%3D%7Ben%3A%7Bfound%3A%22Trackman%20key%20found%22%2Cvalid%3A%22Good%20for%20about%20%7Bh%7D%20more%20hours.%22%2Ccopy%3A%22Copy%22%2Ccopied%3A%22copied%22%2CcopyByHand%3A%22please%20copy%20with%20Ctrl%2BC%20%2F%20Cmd%2BC%22%2Cthen%3A%22Then%20paste%20it%20into%20Golf%20Stats%20Sync.%22%2Cclose%3A%22close%22%2Cwaiting%3A%22Waiting%20for%20Trackman%22%2CwaitingHint%3A%22The%20key%20isn%E2%80%99t%20stored%20here%3B%20it%20comes%20with%20the%20portal%E2%80%99s%20next%20call.%20Click%20Activities%20in%20the%20portal.%22%2Cnothing%3A%22Nothing%20found%20yet%22%2CnothingHint%3A%22Click%20Activities%20in%20the%20portal%2C%20or%20reload%20the%20page%20and%20use%20the%20bookmark%20again.%22%2CwrongPage%3A%22This%20bookmark%20works%20on%20the%20Trackman%20portal%20(portal.trackmangolf.com)%20while%20you%20are%20signed%20in.%22%7D%2Cde%3A%7Bfound%3A%22Trackman-Schl%C3%BCssel%20gefunden%22%2Cvalid%3A%22Gilt%20noch%20etwa%20%7Bh%7D%20Stunden.%22%2Ccopy%3A%22Kopieren%22%2Ccopied%3A%22kopiert%22%2CcopyByHand%3A%22bitte%20mit%20Strg%2BC%20%2F%20Cmd%2BC%20kopieren%22%2Cthen%3A%22Dann%20in%20Golf%20Stats%20Sync%20einf%C3%BCgen.%22%2Cclose%3A%22schlie%C3%9Fen%22%2Cwaiting%3A%22Warte%20auf%20Trackman%22%2CwaitingHint%3A%22Der%20Schl%C3%BCssel%20liegt%20hier%20nicht%20im%20Speicher%2C%20er%20kommt%20mit%20dem%20n%C3%A4chsten%20Abruf%20des%20Portals.%20Klick%20im%20Portal%20auf%20Activities.%22%2Cnothing%3A%22Noch%20nichts%20gefunden%22%2CnothingHint%3A%22Klick%20im%20Portal%20auf%20Activities%2C%20oder%20lade%20die%20Seite%20neu%20und%20nimm%20das%20Lesezeichen%20noch%20einmal.%22%2CwrongPage%3A%22Dieses%20Lesezeichen%20funktioniert%20im%20Trackman-Portal%20(portal.trackmangolf.com)%2C%20w%C3%A4hrend%20du%20angemeldet%20bist.%22%7D%7D%3B(()%3D%3E%7Blet%20e%3D%2F%5Ede%5Cb%2Fi.test(navigator.language)%3F%22de%22%3A%22en%22%2Ct%3DU%5Be%5D%2Cr%3D%22glmsync-key-box%22%3Bdocument.getElementById(r)%3F.remove()%3Blet%20n%3Ddocument.createElement(%22div%22)%3Bn.id%3Dr%2Cn.setAttribute(%22style%22%2C%22position%3Afixed%3Bz-index%3A2147483647%3Bright%3A16px%3Bbottom%3A16px%3Bwidth%3A340px%3Bpadding%3A14px%2016px%3Bborder-radius%3A12px%3Bbackground%3A%2314532d%3Bcolor%3A%23fff%3Bfont%3A14px%2F1.45%20system-ui%2Csans-serif%3Bbox-shadow%3A0%2010px%2034px%20rgba(0%2C0%2C0%2C.4)%22)%2Cdocument.body.append(n)%3Blet%20i%3D(o%2Cc%2Cl%3D%22%22)%3D%3E%7Blet%20a%3Ddocument.createElement(o)%3Breturn%20a.textContent%3Dc%2Cl%26%26a.setAttribute(%22style%22%2Cl)%2Ca%7D%2Cs%3D()%3D%3E%7Blet%20o%3Di(%22a%22%2Ct.close%2C%22color%3A%23f2d16b%3Bcursor%3Apointer%3Btext-decoration%3Aunderline%22)%3Bo.addEventListener(%22click%22%2C()%3D%3En.remove())%3Blet%20c%3Di(%22div%22%2C%22%22%2C%22margin-top%3A8px%3Bfont-size%3A12px%3Bopacity%3A.85%22)%3Breturn%20c.append(o)%2Cc%7D%2Cu%3D(o%2Cc)%3D%3En.replaceChildren(i(%22b%22%2Co)%2Ci(%22div%22%2Cc%2C%22margin-top%3A6px%3Bopacity%3A.9%22)%2Cs())%3Bif(location.hostname!%3D%3D%22portal.trackmangolf.com%22)%7Bu(%22Golf%20Stats%20Sync%22%2Ct.wrongPage)%3Breturn%7Dlet%20p%3D!1%2Cb%3Do%3D%3E%7Bif(p)return%3Bp%3D!0%3Blet%20c%3DMath.max(0%2CMath.round(((h(o%2CDate.now())%3F%3FDate.now())-Date.now())%2F36e5))%2Cl%3Ddocument.createElement(%22textarea%22)%3Bl.readOnly%3D!0%2Cl.value%3Do%2Cl.setAttribute(%22style%22%2C%22width%3A100%25%3Bheight%3A48px%3Bfont%3A11px%2F1.3%20monospace%3Bborder-radius%3A8px%3Bborder%3A0%3Bpadding%3A6px%3Bresize%3Anone%3Bcolor%3A%23111%22)%3Blet%20a%3Di(%22span%22%2C%22%22%2C%22margin-left%3A8px%3Bopacity%3A.85%22)%2Cd%3D()%3D%3E%7Blet%20T%3D()%3D%3E%7Bl.select()%2Ca.textContent%3Dt.copyByHand%7D%3Bnavigator.clipboard%3F.writeText%3Fnavigator.clipboard.writeText(o).then(()%3D%3Ea.textContent%3Dt.copied%2CT)%3AT()%7D%2Cg%3Di(%22button%22%2Ct.copy%2C%22all%3Aunset%3Bcursor%3Apointer%3Bbackground%3A%23f2d16b%3Bcolor%3A%2314532d%3Bfont-weight%3A700%3Bpadding%3A7px%2014px%3Bborder-radius%3A8px%22)%3Bg.addEventListener(%22click%22%2Cd)%3Blet%20S%3Di(%22div%22%2C%22%22%2C%22margin%3A10px%200%208px%22)%3BS.append(g%2Ca)%2Cn.replaceChildren(i(%22b%22%2Ct.found)%2Ci(%22div%22%2Ct.valid.replace(%22%7Bh%7D%22%2CString(c)))%2CS%2Cl%2Ci(%22div%22%2Ct.then%2C%22margin-top%3A8px%3Bfont-size%3A12px%3Bopacity%3A.85%22)%2Cs())%2Cd()%7D%2Cm%3D%5B%5D%3Btry%7Bfor(let%20o%20of%5BlocalStorage%2CsessionStorage%5D)for(let%20c%3D0%3Bc%3Co.length%3Bc%2B%2B)%7Blet%20l%3Do.key(c)%3Bl!%3D%3Dnull%26%26m.push(...f(o.getItem(l)))%7D%7Dcatch%7B%7Dtry%7Bfor(let%20o%20of%20L(document.cookie))m.push(...f(o))%7Dcatch%7B%7Dlet%20k%3DH(m.filter(y)%2CDate.now())%3Bif(k)%7Bb(k)%3Breturn%7Dlet%20R%3Do%3D%3E%7Btry%7Breturn%20new%20URL(String(o)%2Clocation.href).host%3D%3D%3D%22api.trackmangolf.com%22%7Dcatch%7Breturn!1%7D%7D%2CA%3Do%3D%3E%7Bo%26%26h(o%2CDate.now())!%3D%3Dnull%26%26b(o)%7D%2CC%3Dwindow.fetch%3Bwindow.fetch%3Dfunction(o%2Cc)%7Btry%7Blet%20l%3Do%20instanceof%20Request%3Fo.url%3Ao%3Bif(R(l))%7Blet%20a%3Dc%3F.headers%3F%3F(o%20instanceof%20Request%3Fo.headers%3Avoid%200)%2Cd%3Da%20instanceof%20Headers%3Fa.get(%22Authorization%22)%3AArray.isArray(a)%3Fa.find((%5Bg%5D)%3D%3Eg.toLowerCase()%3D%3D%3D%22authorization%22)%3F.%5B1%5D%3Aa%3F.Authorization%3F%3Fa%3F.authorization%3BA(w(d))%7D%7Dcatch%7B%7Dreturn%20C.apply(this%2C%5Bo%2Cc%5D)%7D%3Blet%20P%3DXMLHttpRequest.prototype.open%2C_%3DXMLHttpRequest.prototype.setRequestHeader%2Cv%3Dnew%20WeakMap%3BXMLHttpRequest.prototype.open%3Dfunction(...o)%7Breturn%20v.set(this%2Co%5B1%5D)%2CP.apply(this%2Co)%7D%2CXMLHttpRequest.prototype.setRequestHeader%3Dfunction(o%2Cc)%7Btry%7Bo.toLowerCase()%3D%3D%3D%22authorization%22%26%26R(v.get(this))%26%26A(w(c))%7Dcatch%7B%7Dreturn%20_.call(this%2Co%2Cc)%7D%2Cu(t.waiting%2Ct.waitingHint)%3Btry%7Bdocument.dispatchEvent(new%20Event(%22visibilitychange%22))%2Cwindow.dispatchEvent(new%20Event(%22focus%22))%7Dcatch%7B%7DsetTimeout(()%3D%3E%7Bp%7C%7Cu(t.nothing%2Ct.nothingHint)%7D%2C45e3)%7D)()%3B%7D)()%3B");
    mark.addEventListener("click", (e) => e.preventDefault());
    const area = h("textarea", { rows: "3", id: "paste", "aria-label": t("web.pasteLabel"), placeholder: t("web.pasteLabel"), "data-test": "paste" });
    const use = button(t("web.pasteButton"), async () => {
      use.disabled = true;
      const r = await client.setKey(area.value);
      use.disabled = false;
      if (r.ok) {
        area.value = "";
        keyMessage = null;
      } else {
        keyMessage = r.error === "rejected" ? { text: t("web.keyRejected"), undo: true } : { text: t(r.error === "expired" ? "web.keyExpired" : "web.keyInvalid") };
      }
      await refresh();
    }, { class: "primary", "data-test": "use-key" });
    fill(
      keyBox,
      h("p", {}, t("web.bookmarkHow")),
      h("div", { class: "row" }, mark, h("a", { href: PORTAL_URL, target: "_blank", rel: "noopener" }, t("key.openPortal"))),
      h("p", {}, area),
      h("div", { class: "row" }, use),
      keyMessage ? h("p", { class: "note warn", "data-test": "key-message" }, keyMessage.text) : null,
      keyMessage?.undo ? button(t("web.keyRejectedUndo"), async () => {
        await client.forgetRejected();
        keyMessage = null;
        await refresh();
      }, { class: "link" }) : null
    );
  }
  function drawFile(s) {
    const ready = s.key.state === "ready";
    const save = (reason) => button(t(reason === "manual" ? "web.fileNew" : "web.fileHistory"), async () => {
      fileMessage = t("pairing.fetching");
      drawFile(s);
      const files = [];
      const out = await client.toFile(reason, async (f) => void files.push(f));
      const something = out.status === "synced" && out.result.sessions + out.result.rounds + out.result.round_shots > 0;
      if (something) for (const f of files) download(f.name, f.text);
      if (something && out.status === "synced") {
        fileMessage = t("web.fileDone", { what: t("result.some", { sessions: out.result.sessions, shots: out.result.shots, rounds: out.result.rounds }) });
        if (out.notice) fileMessage += ` ${t(`notice.${out.notice.code}`)}`;
      } else if (out.status === "failed") fileMessage = t("last.failed", { error: t("error.error") });
      else fileMessage = t("web.fileNothing");
      await refresh();
    }, { ...ready ? {} : { disabled: "" }, "data-test": `file-${reason}` });
    fill(
      fileBox,
      h("h2", {}, t("web.fileTitle")),
      h("p", { class: "muted small" }, t("web.fileHow")),
      h("div", { class: "row" }, save("manual"), save("backfill")),
      fileMessage ? h("p", { "data-test": "file-message" }, fileMessage) : null
    );
  }
  async function firstSync() {
    let s;
    try {
      s = await client.status();
    } catch {
      return;
    }
    const ids2 = s.pairings.filter((p) => !p.test).map((p) => p.id);
    for (const id of ids2) busy.add(id);
    draw(s);
    try {
      await client.run("connect");
    } catch {
    } finally {
      for (const id of ids2) busy.delete(id);
      await refresh();
      void planHistory();
    }
  }
  var actions = {
    confirm: (yes) => {
      confirming = true;
      if (last) draw(last);
      void client.confirm(yes).catch(() => null).then(async (state) => {
        confirming = false;
        await refresh();
        if (yes && state?.state === "ready") await firstSync();
      });
    },
    retryWho: () => void client.retryWho().then(refresh),
    fetchNow: (id) => {
      busy.add(id);
      if (last) draw(last);
      void client.run("manual", id).catch(() => void 0).finally(() => {
        busy.delete(id);
        void refresh();
        void planHistory();
      });
    },
    askDisconnect: (id) => {
      asking = id;
      if (last) draw(last);
    },
    disconnect: (id) => {
      asking = null;
      void client.removePairing(id).then(refresh);
    },
    exportLog: () => void client.exportLog().then((log) => download(logName(Date.now()), `${JSON.stringify(log, null, 2)}
`)),
    clearEnded: () => void client.clearEnded().then(refresh),
    forgetKey: () => void client.dropKey().then(refresh),
    openPortal: () => window.open(PORTAL_URL, "_blank", "noopener"),
    confirmTest: (yes) => {
      testConfirming = true;
      if (last) draw(last);
      void client.confirmTest(yes).catch(() => ({ ok: false, error: "not_kept" })).then(async (out) => {
        testConfirming = false;
        await refresh();
        if (!yes) return;
        if (!out.ok) {
          entry.fail(out.error);
          return;
        }
        busy.add(out.id);
        if (last) draw(last);
        await client.run("connect", out.id).catch(() => void 0);
        busy.delete(out.id);
        await refresh();
        void planHistory();
      });
    },
    askEndTest: (id) => {
      askingEnd = id;
      if (last) draw(last);
    },
    endTest: (id) => {
      askingEnd = null;
      void client.endTest(id).catch(() => void 0).then(refresh).then(planHistory);
    },
    // SR-8b: the page is the web app - loaded anew, it is the newest the site serves.
    update: () => window.location.reload()
  };
  void refresh().then(planHistory);
})();
