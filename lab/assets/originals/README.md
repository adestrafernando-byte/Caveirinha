# Atlas recuperado da Alfa 0.4

Os quadros derivam de `hero-idle.png`, `hero-run.png`, `cat-idle.png`, `cat-run.png` e `attack_00.png` a `attack_11.png` da distribuição Alfa 0.4. O arquivo `LEIA-ME.txt` da distribuição atribui a arte a Fernando Blue Wolf. O SHA-256 do ZIP auditado é `955f0eda0662b697cc308599bced461a12b5a84bd1efca7b29e44925948e076d`.

Execute na raiz do repositório com Python 3 e Pillow com suporte a WebP.

```sh
python lab/build-original-atlas.py /caminho/para/extraido/assets
```

O script lê os originais e escreve o WebP lossless e os dois JSON nesta pasta. Os derivados normalizam escala e pés, preservam a altura relativa do passo aéreo e removem resíduos de células adjacentes identificados por inspeção. O recorte de `attack_03` já traz parte do pé traseiro no limite da imagem. O punhal de `attack_10` também chega ao limite do recorte. Esses pontos requerem consulta às pranchas integrais se forem produzidos quadros definitivos.

Os tempos e a correspondência dos quadros a `f-01`, `f-02`, `f-03` e `d-01` foram ajustados para a simulação do laboratório. A terceira sequência combina quadros recuperados para que a preparação permaneça separada do contato. Os golpes e estados sem cobertura usam a apresentação provisória do laboratório.
