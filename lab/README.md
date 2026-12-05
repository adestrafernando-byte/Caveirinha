# Laboratório de combate · Caveirinha

Arena independente de treinamento com foice, daga, inimigos de teste e gráficos geométricos provisórios. O laboratório usa as hipóteses dos [relatórios de revisão](../design/caveirinha/REVISAO-MESTRE.md) para experimentar alcance, impacto e encadeamento.

## Executar

Na raiz do repositório, use Node.js 20.19+ ou 22.12+ e npm.

```sh
cd lab
npm ci
npm test
npm run build
npm run preview
```

Abra `http://localhost:3000/` no navegador do computador que executa o servidor. Para trabalhar com atualização automática, use `npm run dev`. A build também gera `lab/dist/index.html` com JavaScript e CSS embutidos. Abra esse arquivo diretamente no Chrome ou Firefox para testar mesmo sem conexão.

### Android

Na mesma rede Wi‑Fi do computador que executa `npm run preview`, abra no Chrome do Android o endereço **Network** mostrado pelo terminal, com a porta `3000`. Se o computador tiver mais de um endereço, escolha o IP da rede Wi‑Fi. Gire para paisagem e use os dois polegares. Se a rede isolar dispositivos, use outra rede privada para o teste.

Também é possível copiar o HTML da build para o aparelho e tentar abri-lo no Chrome pelo gerenciador de arquivos. O suporte a arquivos HTML locais depende do Android e do aplicativo que os abre. A opção pela rede funciona com o navegador padrão.

## Controles

| Ação | Teclado | Toque |
| --- | --- | --- |
| Mover e correr | A/D ou ←/→ | ←/→ |
| Saltar, depois saltar novamente | Espaço | Salto |
| Ataque e sequência de solo ou aérea | J | Ataque |
| Preparar ataque ascendente ou descendente | W/S ou ↑/↓, mais J | ↑/↓, mais Ataque |
| Guardar e aparar no instante do contato | K | Guarda |
| Esquivar | L | Esquiva |
| Trocar foice/daga | Q | Troca |
| Reiniciar a arena | R | Reiniciar |

Experimente o encadeamento de três ataques de foice no chão. Em seguida use ↑ + Ataque para testar a elevação e siga com salto e ataque aéreo. A daga tem alcance menor e recuperação curta. Observe a preparação do inimigo antes de usar a guarda perfeita. Pressione Ataque após o aparo para testar o contra-ataque. O reinício recoloca os inimigos e restaura a vida.

## Avaliação inicial de Phaser

O spike usa Phaser 3.90 para renderização, escalonamento e gerenciamento de cena. A simulação em módulos JavaScript roda em passos de 60 Hz e expõe dados dos golpes por ID. Isso permite testar o núcleo em Node, variar os parâmetros das armas sem alterar o renderizador e preservar os mesmos contratos se a equipe trocar o motor. Os controles são elementos HTML e cada dedo tem um estado independente.

Phaser atende a este recorte web e permite montar uma build portátil sem dependências em tempo de execução externas ao HTML. A decisão de motor da campanha permanece aberta até medir fluidez e toque em aparelhos físicos e comparar com a base recuperada. Consulte [os testes](TESTES.md) para reproduzir a validação.

## Demonstração visual

O fundo do cemitério foi gerado para esta demonstração e exportado em WebP de 960 × 540. Piso, plataformas, iluminação, névoa e partículas têm camadas próprias. A versão visual mantém a simulação, o mapa de colisões e os tempos de combate do laboratório. Os marcadores de Caveirinha e arma são recursos de teste enquanto as referências aprovadas estiverem ausentes. A campanha e a aparição do Gato continuam fora do recorte jogável desta arena.

O [plano de recuperação visual](../design/caveirinha/RECUPERACAO-E-PRODUCAO-VISUAL.md) descreve os originais, as pranchas e os pedidos de produção. Para integrar material validado, disponibilize o atlas `lab/assets/originals/actors.webp`, o JSON de atlas do Phaser `actors.json` e o índice de clipes `clips.json` no mesmo diretório. Produza os derivados a partir de cópias, com as fontes editáveis preservadas.

```json
{
  "caveirinha": {
    "pivot": [0.5, 0.833333],
    "scale": 1,
    "clips": {
      "run": { "frames": ["cav-run-01", "cav-run-02"], "ticksPerFrame": 4, "loop": true },
      "f-01": { "frames": ["cav-f01-01", "cav-f01-02"], "ticksPerFrame": 4 }
    }
  }
}
```

Os valores acima exemplificam o formato. Use as chaves dos estados da simulação e os IDs de golpe para mapear as pranchas aprovadas. Cada quadro acompanha o estado e o tick da simulação. O pivô de pés fixa a pose no piso e a caixa de colisão permanece responsabilidade da simulação.
