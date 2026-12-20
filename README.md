# EOF Sequence Checker

Inspect an editable sequence of text lengths, identify the first zero-length end marker, total accepted text and flag any later messages. Compare an empty file, silence, an interrupted transfer and extra data after EOF.

**[Open the utility](https://sreenivas-sadhu-prabhakara.github.io/rfc-0013-eof-sequence-checker/)** · [Source](https://github.com/Sreenivas-Sadhu-Prabhakara/rfc-0013-eof-sequence-checker) · [RFC 13](https://www.rfc-editor.org/rfc/rfc13.txt) · [Official metadata](https://www.rfc-editor.org/info/rfc13) · [Errata](https://www.rfc-editor.org/errata_search.php?rfc=13)

## Benefit and audience

Tell an empty file, an unfinished transfer and a completed file apart by looking for an explicit end marker. For students, educators and developers learning file boundaries.

## Run and test

Serve this folder with `python3 -m http.server 8000`, then visit http://localhost:8000. There is no build step and no runtime dependency. `file://` module loading is not supported by all browsers.

Run `node --test` or `npm test` with Node 22 or later. Tests exercise the pure functions in `core.mjs`, including empty, malformed and boundary inputs. `app.mjs` renders only text nodes for user input.

The utility runs offline in an already loaded tab; offline reload is not guaranteed. There are no external assets, tracking, uploads or storage. Reloading resets the inputs. Worksheet export is a local plain-text download. All assets use relative paths for GitHub Pages. Native labeled controls, visible focus, a skip link, live result/error announcements and scrollable result tables support keyboard use.

## Example

24, 16, 0 completes a 40-bit file. A lone 0 completes an empty file. A blank sequence has not completed anything. With 24, 0, 16, the final 16 bits are outside the single file modeled here.

## Evidence and limits

RFC 13, sole proposal paragraph (page 1): auxiliary file transmissions need END-OF-FILE; proposes a length-zero message. Figure 1 is titled Zero Text Length EOF Message.

Original single-file educational checker, not a protocol validator. Input lengths are symbolic text bits; comma/whitespace grammar is ours. The first zero terminates the modeled file. Subsequent messages are excluded and flagged for review because RFC 13 does not define reuse, recovery or duplicate EOF handling. Connection closure without EOF is labeled completion not established by this proposal, not universally invalid. No checksum or header encoding is fabricated.

Read all 59 cached text lines including Figure 1; source is text, not PDF. Padding length, leader/marking contents, checksum algorithm and error/recovery semantics are absent. These tools are original educational interpretations of a 1969 proposal, not current standards. Official status UNKNOWN is not HISTORIC. No formal successor or update is listed.

The complete cached source was read before this tool was planned. Source format: `txt`. SHA-256: `8dc41faaae2bfc245d3c92a7165a4e10d2c3294e11377a8a06e2f351bc58b785`. Official metadata and errata checked on 2026-12-20. No matching errata were returned; that is not a proof of correctness. No formal successor or update is listed by the RFC Editor. RFC 11 is the referenced predecessor context.

Related reading: [RFC 11](https://www.rfc-editor.org/info/rfc11).

## Publication and contributions

The daily runner tests and publishes this directory as its own public repository and Pages website. The canonical URL above is the intended deployment target; this source bundle alone does not establish that publication succeeded. Pages serves the repository root; `.nojekyll` disables Jekyll processing. The inactive Actions template is `ci/test.yml`; the configured publisher cannot upload `.github/workflows` files. Local tests are enforced by the runner.

See [PROMOTION.md](PROMOTION.md) for copy prepared for manual sharing. No social messages are sent. Report issues with an input, expected result and RFC section. Original project code is MIT licensed; referenced RFCs retain their notices. Independent of the IETF and RFC Editor.
