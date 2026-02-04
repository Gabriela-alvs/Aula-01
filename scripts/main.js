const precoBase =200;
    const desconto = 0.10; // 10%
    const frete = 23;

    //Usando Operadores Aritiméticos 
    const valorDesconto = precoBase * desconto;
    const precoFinal = precoBase - valorDesconto;
    const precoFrete = precoFinal + frete;

    //exibindo no html
    document.getElementById('preco-final').innerText = precoFinal;
    document.getElementById('frete-final').innerText = precoFrete;