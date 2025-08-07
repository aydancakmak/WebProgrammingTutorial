const imgUrl = [
    "https://picsum.photos/200/150?random=1",
    "https://picsum.photos/200/150?random=2",
    "https://picsum.photos/200/150?random=3",
    "https://picsum.photos/200/150?random=4",
    "https://picsum.photos/200/150?random=5",
    "https://picsum.photos/200/150?random=6",
    "https://picsum.photos/200/150?random=7",
    "https://picsum.photos/200/150?random=8",
    "https://picsum.photos/200/150?random=9",
    "https://picsum.photos/200/150?random=10"
];

const galeri = document.getElementById('galeri');

imgUrl.forEach(url => 
{
    const img = document.createElement('img');
    img.src = url;
    galeri.appendChild(img);
});
