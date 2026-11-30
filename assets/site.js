/* Renders the shared layout and page content from window.SITE in site-data.js. */
(function () {
  var SITE = window.SITE;
  if (!SITE) return;

  var PAGE = document.body.getAttribute("data-page") || "home";
  var BASE = document.body.getAttribute("data-base") || "";

  function resolve(path) {
    return path.split(".").reduce(function (value, key) {
      return value == null ? undefined : value[key];
    }, SITE);
  }

  function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, function (character) {
      return {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
      }[character];
    });
  }

  function fillBindings() {
    document.querySelectorAll("[data-bind]").forEach(function (element) {
      var value = resolve(element.getAttribute("data-bind"));
      if (value != null) element.textContent = value;
    });
  }

  function renderHeader() {
    var header = document.querySelector("[data-header]");
    if (!header) return;

    var current = window.location.pathname.split("/").pop() || "index.html";

    var links = SITE.navigation
      .map(function (item) {
        var active = item.href === current ? ' aria-current="page"' : "";
        return (
          '<a href="' + escapeHTML(BASE + item.href) + '"' + active + ">" +
          escapeHTML(item.label) +
          "</a>"
        );
      })
      .join("");

    header.innerHTML =
      '<a class="brand" href="' + BASE + 'index.html">' + escapeHTML(SITE.name) + "</a>" +
      '<nav class="site-nav" aria-label="Primary">' + links + "</nav>";
  }

  function renderFooter() {
    var footer = document.querySelector("[data-footer]");
    if (!footer) return;

    footer.innerHTML =
      '<div class="footer-inner">' +
        '<p class="footer-meta">&copy; <span data-year></span> ' +
          escapeHTML(SITE.name) +
        "</p>" +
        socialsMarkup() +
      "</div>";

    var year = footer.querySelector("[data-year]");
    if (year) year.textContent = new Date().getFullYear();
  }

  function socialsItemsMarkup() {
    return SITE.socials
      .map(function (social) {
        var external = /^https?:/i.test(social.url)
          ? ' target="_blank" rel="noopener noreferrer"'
          : "";
        return (
          "<li><a href=\"" + escapeHTML(social.url) + '"' + external + ">" +
          escapeHTML(social.label) +
          "</a></li>"
        );
      })
      .join("");
  }

  function socialsMarkup() {
    return '<ul class="socials">' + socialsItemsMarkup() + "</ul>";
  }

  function renderSocials() {
    document.querySelectorAll("[data-socials]").forEach(function (list) {
      list.innerHTML = socialsItemsMarkup();
    });
  }

  function renderEmail() {
    document.querySelectorAll("[data-email]").forEach(function (anchor) {
      anchor.textContent = SITE.email;
      anchor.setAttribute("href", "mailto:" + SITE.email);
    });
  }

  function renderEntries() {
    var container = document.querySelector("[data-entries]");
    if (!container) return;

    container.innerHTML = SITE.navigation
      .map(function (item, index) {
        var number = String(index + 1).padStart(2, "0");
        return (
          '<a class="entry" href="' + escapeHTML(BASE + item.href) + '">' +
            '<span class="entry-index">' + number + "</span>" +
            '<span class="entry-body">' +
              '<span class="entry-title">' + escapeHTML(item.label) + "</span>" +
              '<span class="entry-desc">' + escapeHTML(item.description) + "</span>" +
            "</span>" +
            '<span class="entry-arrow" aria-hidden="true">&rarr;</span>' +
          "</a>"
        );
      })
      .join("");
  }

  function renderAbout() {
    var paragraphs = document.querySelector("[data-about-paragraphs]");
    if (paragraphs) {
      paragraphs.innerHTML = SITE.about.paragraphs
        .map(function (paragraph) {
          return "<p>" + escapeHTML(paragraph) + "</p>";
        })
        .join("");
    }

    var facts = document.querySelector("[data-about-facts]");
    if (facts) {
      facts.innerHTML = SITE.about.facts
        .map(function (fact) {
          return (
            "<div><dt>" + escapeHTML(fact.label) + "</dt>" +
            "<dd>" + escapeHTML(fact.value) + "</dd></div>"
          );
        })
        .join("");
    }
  }

  function renderProjects() {
    var container = document.querySelector("[data-projects]");
    if (!container) return;

    container.innerHTML = SITE.projects
      .map(function (project) {
        var tags = project.tags && project.tags.length
          ? '<ul class="tags">' + project.tags
              .map(function (tag) {
                return "<li>" + escapeHTML(tag) + "</li>";
              })
              .join("") + "</ul>"
          : "";

        var link = project.link
          ? '<a class="text-link" href="' + escapeHTML(project.link.url) + '">' +
              escapeHTML(project.link.label) + " &rarr;</a>"
          : "";

        return (
          '<article class="project">' +
            '<div class="project-head">' +
              "<h2>" + escapeHTML(project.name) + "</h2>" +
              '<span class="project-year">' + escapeHTML(project.year) + "</span>" +
            "</div>" +
            '<p class="project-desc">' + escapeHTML(project.description) + "</p>" +
            '<div class="project-foot">' + tags + link + "</div>" +
          "</article>"
        );
      })
      .join("");
  }

  function renderWriting() {
    var list = document.querySelector("[data-writing]");
    if (!list) return;

    list.innerHTML = SITE.writing.posts
      .map(function (post) {
        return (
          "<li>" +
            '<a class="post" href="' + escapeHTML(post.url) + '">' +
              '<span class="post-date">' + escapeHTML(post.date) + "</span>" +
              '<span class="post-main">' +
                '<span class="post-title">' + escapeHTML(post.title) + "</span>" +
                '<span class="post-desc">' + escapeHTML(post.description) + "</span>" +
              "</span>" +
              '<span class="post-arrow" aria-hidden="true">&rarr;</span>' +
            "</a>" +
          "</li>"
        );
      })
      .join("");
  }

  function setTitle() {
    if (PAGE === "home") {
      document.title = SITE.name + " \u2014 " + SITE.role;
    } else {
      document.title = document.title + " \u2014 " + SITE.name;
    }
  }

  fillBindings();
  renderHeader();
  renderFooter();
  renderEmail();
  renderSocials();
  renderEntries();
  renderAbout();
  renderProjects();
  renderWriting();
  setTitle();
})();
