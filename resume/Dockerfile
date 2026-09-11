FROM debian:bookworm-slim

ARG DEBIAN_FRONTEND=noninteractive

RUN apt-get update \
    && apt-get install --yes --no-install-recommends \
        latexmk \
        texlive-fonts-extra \
        texlive-fonts-recommended \
        texlive-lang-portuguese \
        texlive-latex-base \
        texlive-latex-extra \
        texlive-latex-recommended \
    && rm -rf /var/lib/apt/lists/*

# newtxtext loads binhex.tex, which Debian ships outside its fonts package.
RUN apt-get update \
    && apt-get install --yes --no-install-recommends texlive-plain-generic \
    && rm -rf /var/lib/apt/lists/*

# newtxtext uses the Type1 metrics supplied by Debian's TeX Gyre package.
RUN apt-get update \
    && apt-get install --yes --no-install-recommends tex-gyre \
    && rm -rf /var/lib/apt/lists/*

WORKDIR /workspace
