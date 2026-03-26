

const themes = localStorage.getItem('theme');
console.log(themes);
if(themes ==='dark')
{
    document.body.classList.add('dark');
    document.body.classList.remove('light');
}
else 
{
    document.body.classList.remove('dark');
    document.body.classList.add('light');
}