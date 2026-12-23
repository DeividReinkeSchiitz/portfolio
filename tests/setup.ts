// Catalog configuration imports static images that Node does not render.
require.extensions[".svg"] = (module, filename) => {
  module.exports = { src: filename };
};
