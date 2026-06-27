.PHONY: help install dev build preview check gen-og clean distclean

help:          ## Lista os alvos disponíveis
	@grep -E '^[a-zA-Z_-]+:.*?## .*$$' $(MAKEFILE_LIST) | \
		awk 'BEGIN {FS = ":.*?## "}; {printf "  \033[36m%-12s\033[0m %s\n", $$1, $$2}'

install:       ## Instala as dependências
	npm install

dev:           ## Roda em desenvolvimento (http://localhost:4321)
	npm run dev

build:         ## Gera o build de produção em ./dist
	npm run build

preview: build ## Builda e serve o build localmente
	npm run preview

check:         ## Type-check (astro check)
	npm run check

gen-og:        ## Regenera a capa Open Graph e os ícones (public/og, public/icons)
	npm run gen:og

clean:         ## Remove o build
	rm -rf dist .astro

distclean: clean ## Remove build + dependências
	rm -rf node_modules
