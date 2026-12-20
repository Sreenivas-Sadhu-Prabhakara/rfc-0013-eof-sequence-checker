# Sharing kit — EOF Sequence Checker

## One-sentence benefit

Tell an empty file, an unfinished transfer and a completed file apart by looking for an explicit end marker.

## Short share post

EOF Sequence Checker: Tell an empty file, an unfinished transfer and a completed file apart by looking for an explicit end marker. Try this free, open-source browser lesson inspired by RFC 13: https://sreenivas-sadhu-prabhakara.github.io/rfc-0013-eof-sequence-checker/ An original educational interpretation of a 1969 proposal.

## Longer community post

What can an early networking proposal teach us today? EOF Sequence Checker turns RFC 13 into a hands-on lesson for students, educators and developers learning file boundaries. Inspect an editable sequence of text lengths, identify the first zero-length end marker, total accepted text and flag any later messages. Compare an empty file, silence, an interrupted transfer and extra data after EOF. 24, 16, 0 completes a 40-bit file. A lone 0 completes an empty file. A blank sequence has not completed anything. With 24, 0, 16, the final 16 bits are outside the single file modeled here.

The RFC's official status is UNKNOWN (Legacy), not HISTORIC. This is a historical educational tool, not a current protocol implementation. Assumptions and missing details are labeled beside the result. Inputs remain in your browser; the loaded tab works offline, with no account or tracking. Download a worksheet for discussion.

Try it after publication: https://sreenivas-sadhu-prabhakara.github.io/rfc-0013-eof-sequence-checker/
Source: https://github.com/Sreenivas-Sadhu-Prabhakara/rfc-0013-eof-sequence-checker
Original RFC: https://www.rfc-editor.org/rfc/rfc13.txt
Corrections and errata: https://www.rfc-editor.org/errata_search.php?rfc=13

## Teaching exercise

Start with Empty file, then delete the zero. What evidence disappeared? Next load Data after EOF. Explain why the checker excludes the final message without claiming what a real receiver must do.

Ask learners to separate source-backed observations from assumptions. Discuss the result together and compare it with the linked RFC section.

## Sharing notes

Prepared for manual review and sharing; no social post has been sent. Confirm the daily runner has published and verified the site before using the public URL. Share where relevant to the community, invite corrections with source evidence, and collect voluntary feedback rather than tracking visitors.
