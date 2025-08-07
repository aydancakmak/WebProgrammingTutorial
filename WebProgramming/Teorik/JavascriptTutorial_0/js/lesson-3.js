// Parametresi Fonksiyon Tanımlama ve Çağırma
/*
function ClickMe()
{
console.log("tıklandım");
}

ClickMe();

---html file

<button onclick= "ClickMe();">ClickMe!</button>

*/

//Döngüler for, while, do-while

//Array tanımı fonksiyonları ve forEach kullanısı
/*
array.join('|');
array.push("Last Element Adding");
array.unshift("First Element Adding");
array.pop();   read last element and remove array
array.shift();  read first element and remove array
array.sort();  => alfabetik sıralama
array.sort(function(a,b){return a-b});  =>sayısal sıralama asc 1-10
array.sort(function(a,b){return b-a});  =>sayısal sıralama asc 10-1
array.slice(2,4);  parça almak
array.revers();  array i mevcut sırasını tersten sıralar

var arr3 = arr1.concat(arr2);


*/


//Değişken tanım ve veri tipleri
/*
var, let, const
string, number, boolean, object, undefined
*/

function DiziOrnekleri()
{
    var numbers=[3,5,12,4,9,19];

    console.log(numbers);
    
    //' tek tırnak işareti
    // `` altgr+; kesme işareti
    //"" cift tırnak
    
    console.log("---------");
    
    for(let i=1; i <= 5; i++)
    {
        numbers.sort(function(a,b)
        {
            //console.log(`${a}-${b}=${a-b}`);
            //console.log(`${a}-${b}=${b-a}`);
            return 0.5 - Math.random(); 
        });
        console.log(numbers);
    }
}



//String ifadeler için fonksiyonlar

function MetinselOrnekler()
{
    var metinselIfade = "merhaba dünya ünlüler için bugün hava cok güzel";
console.log(metinselIfade.length);
console.log(metinselIfade[0]);
console.log(metinselIfade.indexOf("ün"));
console.log(metinselIfade.lastIndexOf("ün"));   //RegEx kullanımı
console.log(metinselIfade.includes("ün"));    //C# daki string.contains
console.log(metinselIfade.slice(4,26));
// console.log(metinselIfade.replace(("ün", "UN")));
// console.log(metinselIfade.replace("ün","UN").replace("ün", "UN"));
// console.log(metinselIfade.replace("ün","UN").replace("ün", "UN").replace("ün", "UN"));
console.log(metinselIfade.replaceAll("ün", "UN"));

console.log("-".repeat(10));
console.log(metinselIfade.toUpperCase());
console.log(metinselIfade.toLowerCase());

console.log("-".repeat(10));
console.log("BUGÜN YARIN DÜN ISI YAĞMUR ÇAMUR ÖRDEK".toLocaleLowerCase("tr"));
console.log("bugün yarın iki dün ısı yağmur çamur ördek".toLocaleUpperCase("tr"));
 
console.log("BUGÜN YARIN DÜN ISI YAĞMUR ÇAMUR ÖRDEK ş".toLowerCase());
console.log("bugün yarın iki dün ısı yağmur çamur ördek ş".toUpperCase());
console.log("-".repeat(10));


console.log(metinselIfade.charAt(10));
console.log(metinselIfade.split(" ").join("|"));
console.log(metinselIfade.replaceAll(" ","|"));
}

//Matematik İşlemler

function MatematikselOrnekler()
{
    const PI= Math.PI;

    console.log(PI);
    console.log(typeof(PI));
    console.log(PI.toFixed(0));
    console.log(PI.toFixed(2));
    console.log(PI.toFixed(5));

    console.log(PI.toPrecision(7)); 
    
    console.log(Math.round(4.4));  
    console.log(Math.round(4.5));  
    console.log(Math.round(4.6));  

    console.log(Math.ceil(4.4));  
    console.log(Math.ceil(4.5));  
    console.log(Math.ceil(4.6)); 

    console.log(Math.floor(4.4));  
    console.log(Math.floor(4.5));  
    console.log(Math.floor(4.6));

    console.log(Math.min(3,5,9,-2,77));
    console.log(Math.max(3,5,9,-2,77));

    console.log(Math.pow(2,3));
    console.log(Math.sqrt(49));

    console.log(Math.random());

    //1-10

    var random= Math.random();

    console.log(random);
    console.log(Math.ceil(random*10));
    console.log(Math.E);
    console.log(Math.exp(2));        //e^2 işlemini yapar
    console.log(Math.pow(Math.E,2)); // e^2 işlemini yapar daha hassas
}


function TarihselOrnekler()
{
    var bugun= new Date();
    console.log(bugun);
    console.log(bugun.getDate());   //1-31
    console.log(bugun.getDay());    //0-6 =>0 pazar
    console.log(bugun.getMonth());    //0-11  =>0 ocak
    console.log(bugun.getFullYear());  //yyyy
    console.log(bugun.getHours());     //0-23
    console.log(bugun.getMinutes());   //0-59
    console.log(bugun.getSeconds());   //0-59
    console.log(bugun.getTime());     //01.07.1997 00:00:00 dan itibaren ms

    var herhangiBirTarih = new Date(1997,0,29,6,30,7);
    console.log(herhangiBirTarih);
    console.log(herhangiBirTarih.getDate());   //1-31
    console.log(herhangiBirTarih.getDay());    //0-6 =>0 pazar
    console.log(herhangiBirTarih.getMonth());    //0-11  =>0 ocak
    console.log(herhangiBirTarih.getFullYear());  //yyyy
    console.log(herhangiBirTarih.getHours());     //0-23
    console.log(herhangiBirTarih.getMinutes());   //0-59
    console.log(herhangiBirTarih.getSeconds());   //0-59
    console.log(herhangiBirTarih.getTime());     //01.07.1997 00:00:00 dan itibaren ms

    console.log("-".repeat(10));

    bugun.setDate(bugun.getDate()+7);  //bir hafta C# AddDays();
    bugun.setMonth(bugun.getMonth()+7);  //bir hafta C# AddDays();
    bugun.setFullYear(bugun.getFullYear()+7);  //bir hafta C# AddDays();

    console.log(bugun.getDate());
    console.log(bugun.getMonth());
    console.log(bugun.getFullYear());
    console.log(bugun);

    //3382607099157

    console.log(bugun.setTime(3382607099157));
    console.log(bugun);
  
    
}    

function KararYapilari()
{
    var random = Math.random();
    var sayi= Math.ceil(random*10);

    if(sayi>5)
        console.log("5 den büyük");
    else if(sayi==5)
        console.log("5");
    else
    console.log("5 den küçük");

    switch (sayi) 
    {
        case 1:
            console.log("sayı 1");
            break;
        case 3:
            console.log("sayı 3");
            break;
        case 5:
            console.log("sayı 5");
            break;
        case 2:
        case 4:
        case 6:  
            console.log("sayı 2 ya da 4 ya da 6 " + sayi);
            break;  
    
        default:
            console.log("sayı değeri alan dışı");
            break;
    }

}

function HataYakalamaOrnekleri()
{

    var sayi='123A';
    console.log(isNaN(sayi));   //not a number
    console.log(isFinite(sayi));  //sonlu bir sayı mı false

    // try 
    // {
    //     console.log(number);
       
    // } catch (error) 
    // {
    //     console.log(error.message);
    //     console.log(error.name);
    //     console.log(error.stack);
    // }

    // try 
    // {
    //     var number=5.123456
    //     console.log(number.toFixed(101));
       
    // } catch (error) 
    // {
    //     console.log(error.message);
    //     console.log(error.name);
    //     console.log(error.stack);
    // }

    try 
    {
        throw {name:"özel durum", message:"bir hata oluştu", stack:"line x y z"};
    } catch (error) 
    {
        console.log(error);
        console.log(error.message);
        console.log(error.name);
        console.log(error.stack);
    }
}

//DiziOrnekleri();
//MetinselOrnekler();
//MatematikselOrnekler();
//TarihselOrnekler();
//KararYapilari();
HataYakalamaOrnekleri();
