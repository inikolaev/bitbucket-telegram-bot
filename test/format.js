var expect = require('chai').expect;
var { bold, link, issueLink } = require('../lib/format');

describe('format.js', function () {
  it('should not break names with underscores or asterisks', function () {
    expect(bold("john_doe *x*")).to.be.equal("<b>john_doe *x*</b>");
  });

  it('should escape html characters', function () {
    expect(bold("a <b> & c")).to.be.equal("<b>a &lt;b&gt; &amp; c</b>");
    var entity = { title: "x <y>", links: { html: { href: "http://e.com/?a=1&b=2" } } };
    expect(link(entity)).to.be.equal('<a href="http://e.com/?a=1&amp;b=2">x &lt;y&gt;</a>');
  });

  it('should format text as bold', function () {
    expect(bold("text")).to.be.equal("<b>text</b>");
  });

  it('should format entity as a link', function () {
    var entity = {
      title: "Entity title",
      links: {
        html: {
          href: "http://example.com"
        }
      }
    };

    expect(link(entity)).to.be.equal("<a href=\"http://example.com\">Entity title</a>");
  });

  it('should take url from one entity and title from another', function () {
    var entity1 = {
      title: "Entity1 title",
      links: {
        html: {
          href: "http://entity1.com"
        }
      }
    };

    var entity2 = {
      title: "Entity2 title",
      links: {
        html: {
          href: "http://entity2.com"
        }
      }
    };

    expect(link(entity1, entity2)).to.be.equal("<a href=\"http://entity1.com\">Entity2 title</a>");
  });

  it('should take url from entity and title from second argument', function () {
    var entity = {
      title: "Entity title",
      links: {
        html: {
          href: "http://example.com"
        }
      }
    };

    expect(link(entity, "Custom title")).to.be.equal("<a href=\"http://example.com\">Custom title</a>");
  });

  it('should keep square brackets in link title', function () {
    var entity = {
      title: "Entity title with [square] brackets",
      links: {
        html: {
          href: "http://example.com"
        }
      }
    };

    expect(link(entity)).to.be.equal("<a href=\"http://example.com\">Entity title with [square] brackets</a>");
  });

  it('should format issue link', function() {
    var issue = {
      id: 1,
      title: "Issue title",
      links: {
        html: {
          href: "http://example.com/issues/1"
        }
      }
    };

    expect(issueLink(issue)).to.be.equal("<a href=\"http://example.com/issues/1\">#1: Issue title</a>");
  });
});
