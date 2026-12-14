# Mais Fit

Diário nutricional e cronômetro de jejum em um app leve, instalável e que funciona offline. Feito com HTML, CSS e JavaScript, sem dependências nem cadastro. Refeições, metas, histórico e jejum ficam salvos localmente no aparelho.

## Usar e instalar

O app precisa ser aberto por HTTPS para instalar e funcionar offline. Para testar no computador, sirva esta pasta em `localhost`:

```sh
python3 -m http.server 8000
```

Abra `http://localhost:8000`. Em produção, publique os arquivos em qualquer hospedagem estática com HTTPS. Para publicar neste repositório pelo GitHub Pages:

Antes do primeiro deploy, abra **Settings → Pages** no repositório e selecione **GitHub Actions** como fonte em **Build and deployment**. Depois disso, o workflow publica automaticamente a cada atualização da branch `main`. Abra `https://juanguilhermi350-alt.github.io/Mais-fit/` quando a execução terminar.

No Android, use **Instalar app** no navegador ou **Adicionar à tela inicial** no menu. No iPhone/iPad, abra no Safari, toque em **Compartilhar** e escolha **Adicionar à Tela de Início**.

## Recursos

- Registro e remoção de refeições com calorias e macronutrientes.
- Metas diárias editáveis e resumo do consumo.
- Seletor de dias, salvamento no histórico e gráfico dos últimos sete dias.
- Cronômetro de jejum com protocolos de 14, 16, 18 e 20 horas.
- Cache do app para uso offline após a primeira visita.

O app não envia seus dados a um servidor. Eles ficam no armazenamento local do navegador e podem ser apagados ao limpar os dados do site. As metas são apenas ferramentas de acompanhamento, não recomendações médicas.
