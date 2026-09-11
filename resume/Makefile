DOCUMENTS := curriculo resume
IMAGE_NAME ?= portfolio-resume-latex
PUBLIC_DIR := ../public/resume
DOCKER := docker
DOCKER_RUN := $(DOCKER) run --rm --network none --user "$(shell id -u):$(shell id -g)" --env HOME=/tmp --tmpfs /tmp --volume "$(CURDIR):/workspace" --workdir /workspace "$(IMAGE_NAME)"

.PHONY: image pdf publish clean help

image: Dockerfile
	$(DOCKER) build --tag "$(IMAGE_NAME)" .

pdf: image
	mkdir -p build
	$(DOCKER_RUN) latexmk -gg -pdf -interaction=nonstopmode -halt-on-error $(addsuffix .tex,$(DOCUMENTS))
	$(MAKE) publish

publish:
	test -f build/curriculo.pdf
	test -f build/resume.pdf
	mkdir -p "$(PUBLIC_DIR)"
	install -m 0644 build/curriculo.pdf "$(PUBLIC_DIR)/curriculo.pdf"
	install -m 0644 build/resume.pdf "$(PUBLIC_DIR)/resume.pdf"

clean:
	find build -mindepth 1 -maxdepth 1 -type f ! -name '.gitkeep' -delete
	find "$(PUBLIC_DIR)" -mindepth 1 -maxdepth 1 -type f -name '*.pdf' -delete 2>/dev/null || true

help:
	@printf '%s\n' 'Uso: make <alvo> [IMAGE_NAME=nome-da-imagem]'
	@printf '%s\n' '  pdf      cria a imagem, compila os dois PDFs localmente e os publica no portfolio'
	@printf '%s\n' '  image    cria a imagem Docker com toda a toolchain LaTeX'
	@printf '%s\n' '  publish  copia os PDFs já compilados para public/resume'
	@printf '%s\n' '  clean    remove somente os artefatos PDF e arquivos auxiliares gerados'
