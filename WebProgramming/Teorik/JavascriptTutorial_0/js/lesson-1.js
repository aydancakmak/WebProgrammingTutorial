var metinselIfade="gitti";
var sayisalIfade=5;
var mantiksalIfade=true;
var objectIfade={};
var arrayIfade=[];
var arrayIfade2= new Array();
var bosBirsey;


// console.log(typeof(metinselIfade));
// console.log(typeof(sayisalIfade));
// console.log(typeof(mantiksalIfade));
// console.log(typeof(objectIfade));
// console.log(typeof(arrayIfade));
// console.log(typeof(arrayIfade2));
// console.log(typeof(bosBirsey));
// console.log(typeof(yokBirsey));


var mesaj="log yazdım";
var mesaj="test";
var sayi1=15;

const pi=3.14;

{
    //console.log(sayi1);
    
    //console.log(sayi);  //hata uncaught reference error
    
    let sayi=10;

    {
        //console.log(sayi);  //calisir

        let sayi2=20;

        //console.log(sayi2);
    }
    //console.log(sayi);  //calisir
    //console.log(sayi2);  //hata

    
}

//console.log(sayi); //hata sayi is not defined
//console.log(sayi1); 


function ClickMe()
{
    //var mesaj="log yazdım fonksiyon içinde";
    //alert('tıklandım'); 
    //console.log(mesaj); 
    //console.log(sayi);
}
//console.log(sayi);

//console.log(pi);

//pi=5;

//console.log(pi);

//! bu dikkat önemli
//? bu information
//* information highlight
//TODO: yapılacaklar


function Topla(sayi1,sayi2)
{
    return sayi1+sayi2;
}
var sonuc= Topla(6,8);

//* uyarı mesajı
//alert("kullanıcıya uyarı mesajı");

//* kullanıcıdan onay almak
// var cevap=confirm("bunu yapmak istiyor musun");

// console.log(cevap);

// var yas=prompt("lütfen yaşınızı girin","0");

// console.log(yas);
// console.log(typeof(yas));

// var yasNumber=parseInt(yas);

// console.log(yasNumber);
// console.log(typeof(yasNumber));

// console.info("bu bir log");
// console.log("bu bir info");
// console.warn("bu bir warn");
// console.error("bu bir error");

//renkli uyarı vermek istersek

//console.info("%c bu bir log 💟","color:orange; font-size:32px; background-color:black");

//Aritmetik işlemler

var sonuc1=5 + 6;
var sonuc2=5 - 6;
var sonuc3=5 * 6;
var sonuc4=5 / 6;
var sonuc5=5 % 6;

// console.log(sonuc1);
// console.log(sonuc2);
// console.log(sonuc3);
// console.log(sonuc4);
// console.log(sonuc5);

// var num1= prompt("1. sayı girin","0");
// var num2= prompt("2. sayı girin","0");

// var result= parseInt(num1) + parseInt(num2);

// if(result % 2 == 0)
//     {
//         console.log("sonuç çift");
//     }
//     else
//     {
//         console.log("sonuç tek");
//     }

var adet= prompt("kaç adet tshirt istiyorsun","0");

for (let index = 1; index <= adet; index++) 
 {
    var tshirt= prompt(index+ ". tshirt icin renk belirt (kırmızı,mavi,yeşil)","kırmızı");

    if(tshirt == "kırmızı")
     {
        alert(index + ". tisört" + tshirt + " renktir. fiyat: 100tl");
        console.log(index + ". tisört" + tshirt + " renktir. fiyat: 100tl");
     }
     else if(tshirt == "mavi")
     {
        alert(index + ". tisört" + tshirt + " renktir. fiyat: 200tl");
        console.log(index + ". tisört" + tshirt + " renktir. fiyat: 200tl");
     }
    else if(tshirt == "yeşil")
     {
        alert(index + ". tisört" + tshirt + " renktir. fiyat: 300tl");
        console.log(index + ". tisört" + tshirt + " renktir. fiyat: 300tl");
     }
     else
     {
        var varsayilanRenkOlsunMu= confirm("seçilen renk yok, varsayılan renk olarak kırmızı ister misin");

        if(varsayilanRenkOlsunMu)
            {
                tshirt="kırmızı";
                
                alert(index + ". tisört" + tshirt + " renktir. fiyat: 100tl");
                console.log(index + ". tisört" + tshirt + " renktir. fiyat: 100tl"); 
            }
            else
            {
                alert(index + ". tisörtünüz için yeniden renk seç"); 
                index--;
            }
     }
 }


