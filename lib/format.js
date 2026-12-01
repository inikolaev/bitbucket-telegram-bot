// Messages are sent with parse_mode HTML. Telegram's legacy Markdown has no way
// to escape _ * ` [ inside bold or link text, so a name like "john_doe" breaks it.
function escapeHtml(text) {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function bold(text) {
  return "<b>" + escapeHtml(text) + "</b>";
}

function link(entity1, entity2) {
  var title = entity1.title;
  var link = entity1.links.html.href;

  if (entity2 && entity2.title) {
    title = entity2.title;
  } else if (entity2) {
    title = entity2;
  }

  return '<a href="' + escapeHtml(link).replace(/"/g, "&quot;") + '">' + escapeHtml(title) + "</a>";
}

function issueTitle(issue) {
  return "#" + issue.id + ": " + issue.title
}

function issueLink(issue) {
  return link(issue, issueTitle(issue));
}

module.exports = {
  escapeHtml: escapeHtml,
  bold: bold,
  link: link,
  issueTitle: issueTitle,
  issueLink: issueLink
}
