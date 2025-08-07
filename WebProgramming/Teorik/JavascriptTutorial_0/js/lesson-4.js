// Object Tanımlama

var batuhan = 
{
    memleket : "nevşehir",
    tuttuguTakim : "galatasaray",
    arabasiVarMi : true,
    arabasi :  
    {
        marka : "skoda",
        model : "superb",
        yil : 2022,
        km : 31750,
        renk : "indigo"
    },
    dogumTarihi : new Date(2000,0,20),
    dogumTarihiStr : new Date(2000,0,20).toLocaleDateString(),
    medeniDurumu : "bekar",
    hobileri : 
    [
        {
            adi : "kitap okumak",
            sure : 5
        },
        {
            adi : "gitar çalmak",
            sure : 10
        },
        {
            adi : "go kart",
            sure : 3
        }
    ],
    notlar :[75,98,100],

    notOrtalama : function()
    {
        var toplamNotlar = this.notlar.reduce((toplam, anlikDeger) =>
        {
            return toplam+anlikDeger;
        });
        var notSayisi = this.notlar.length;

        return toplamNotlar/notSayisi;
    }
};

console.log(batuhan.arabasiVarMi);
console.log(batuhan.arabasi.marka);

console.log(batuhan.hobileri[1].adi);

batuhan.hobileri.forEach((hobi, i) => {
    console.log(`${i+1}. ${hobi.adi} ${hobi.sure} yıldır`);
});

console.log(batuhan.notOrtalama());

//class tanımlama

function Kisi(adi,soyadi,yas)
{
    this.adi = adi;
    this.soyadi = soyadi;
    this.yas = yas;
}
console.log(typeof(Kisi));

var yeniKisi = new Kisi("göksel","kalyoncu",35);

console.log(batuhan);
console.log(yeniKisi);

class Kitap
{
    constructor(yazarAdi,yazarSoyadi,kitapAdi,sayfaSayisi)
    {
        this.yazarAdi=yazarAdi;
        this.yazaSoyadi=yazarSoyadi;
        this.kitapAdi=kitapAdi;
        this.sayfaSayisi=sayfaSayisi;
    }

    YazarAdiSoyadi = function()
    {
        return this.yazarAdi + " " + this.yazaSoyadi;
    }
    YazarAdiSoyadiArrowFunc = () =>
    {
        return this.yazarAdi + " " + this.yazaSoyadi;
    }
    YazarAdiSoyadiArrowFuncShort = () => this.yazarAdi + " " + this.yazaSoyadi;
        
}
console.log(typeof(Kitap));

var yeniKitap = new Kitap("göksel","kalyoncu","kim korkar C# dan",123);

console.log(yeniKitap);
console.log(yeniKitap.kitapAdi);
console.log(yeniKitap.yazarAdi);

console.log(yeniKitap.YazarAdiSoyadi());
console.log(yeniKitap.YazarAdiSoyadiArrowFunc());
console.log(yeniKitap.YazarAdiSoyadiArrowFuncShort());

var sayHello = function()
{
    console.log("hello javascript variable function");
}

sayHello();

var toplama = (a,b) => a + b;
var carpma = (a,b) => a * b;
var bolme = (a,b) => a / b;
var cikarma = (a,b) => a - b;
var ortalama = function(... nums)
{
    var toplam = nums.reduce((p,c) => p + c);
    return bolme(toplam,nums.length);
}

console.log(toplama(5,3));
console.log(carpma(5,3));
console.log(bolme(5,3));
console.log(cikarma(5,3));

console.log(ortalama(3,5,7,8,10));

class Hayvan
{
    /**
     * @adi string name of animal
     */
    constructor(adi) 
    {
       this.Adi = adi;    
    }

    AdiNedir()
    {
        return this.Adi;
    }
}

class Kedi extends Hayvan
{
    /**
     *
     */
    constructor(adi,cinsi) 
    {
        super(adi);
        this.Cinsi = cinsi;
    }

    CinsiNedir()
    {
        return this.Cinsi;
    }
    SenKimsin()
    {
        return "Im a cat my name is " + this.Adi + " and type of " + this.Cinsi
    }
}

var hayvan = new Hayvan()

var blackWhiteCat = new Kedi("black white","sokak kedisi");

console.log(blackWhiteCat.AdiNedir());
console.log(blackWhiteCat.CinsiNedir());
console.log(blackWhiteCat.SenKimsin());

console.log("-".repeat(10));

console.log(JSON.stringify(yeniKisi));
console.log(JSON.stringify(yeniKitap));
console.log(JSON.stringify(batuhan));

console.log("-".repeat(10));

var kisiJasonStr= JSON.stringify(yeniKisi);

console.log(kisiJasonStr);

var jsonKisiClass = JSON.parse(kisiJasonStr);

console.log(jsonKisiClass);

console.log("-".repeat(10));

var batuJson= JSON.stringify(batuhan);

console.log(batuJson);

var batuObject = JSON.parse(batuJson);
 
console.log(batuObject);


    