# bergwhitt.com

[![Verify site](https://github.com/danny-berg-whitt/bergwhitt-website/actions/workflows/verify.yml/badge.svg)](https://github.com/danny-berg-whitt/bergwhitt-website/actions/workflows/verify.yml)
[![Published to GitHub Pages](https://github.com/danny-berg-whitt/bergwhitt-website/actions/workflows/pages/pages-build-deployment/badge.svg)](https://github.com/danny-berg-whitt/bergwhitt-website/actions/workflows/pages/pages-build-deployment)

The website of Berg, Whitt & Associates, LLC, served by GitHub Pages at
<https://bergwhitt.com/>. The [`docs/`](docs) folder is exactly what the site
serves: plain HTML, one stylesheet, one small script, images and a PDF. Nothing
is loaded from other sites.

## Verification

The **Verify site** workflow ([`.github/workflows/verify.yml`](.github/workflows/verify.yml))
runs on every update, once a day, and on demand. Its badge is green only when
all of these pass:

- **W3C standards.** Every page, the stylesheet and the icon pass the
  [W3C Nu HTML Checker](https://validator.github.io/validator/) (the checker
  behind <https://validator.w3.org/nu/>) with no errors.
- **Published as is.** Every file in `docs/` is served at its address on
  <https://bergwhitt.com/>, byte for byte.
- **HTTPS.** The certificate is valid for `bergwhitt.com` and `www.bergwhitt.com` and has
  at least three weeks left.
- **Addresses.** `http://` and `www.` redirect to `https://bergwhitt.com/`, each
  page's address without its trailing slash redirects to the address with one,
  and unknown addresses get the site's 404 page.

The **Published to GitHub Pages** badge shows whether GitHub's own publishing of
the latest update succeeded.

## Check it yourself

- HTML: [W3C Nu HTML Checker](https://validator.w3.org/nu/?doc=https%3A%2F%2Fbergwhitt.com%2F)
- CSS: [W3C CSS Validation Service](https://jigsaw.w3.org/css-validator/validator?uri=https%3A%2F%2Fbergwhitt.com%2Fstyles.css&profile=css3svg)
- HTTPS: [SSL Labs server test](https://www.ssllabs.com/ssltest/analyze.html?d=bergwhitt.com)

## Contact

Questions about the site: [info@berg-whitt.com](mailto:info@berg-whitt.com).
