# Gera <ferramenta>/index.html a partir de src/<ferramenta>.html, embutindo o código comum de _shared/
import pathlib
pdf=pathlib.Path('_shared/pdf.js').read_text()
lista=pathlib.Path('_shared/lista.js').read_text()+'\n'+pathlib.Path('_shared/receitas.js').read_text()
css=pathlib.Path('_shared/lista.css').read_text()
for src in sorted(pathlib.Path('src').glob('*.html')):
    out=pathlib.Path(src.stem)/'index.html'; out.parent.mkdir(exist_ok=True)
    out.write_text(src.read_text().replace('//@@PDF@@',pdf).replace('//@@LISTA@@',lista).replace('/*@@CSS@@*/',css))
    print('ok',out)
