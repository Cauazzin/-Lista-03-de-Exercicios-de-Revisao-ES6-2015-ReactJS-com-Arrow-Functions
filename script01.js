const links = [
  { texto: "Google", url: "https://google.com" },
  { texto: "GitHub", url: "https://github.com" }
];

const tagsHTML = links.map(({ texto, url }) => `<a href="${url}">${texto}</a>`);

console.log(tagsHTML);
// [ '<a href="https://google.com">Google</a>', '<a href="https://github.com">GitHub</a>' ]