import './install.js'
if(new URLSearchParams(location.search).has('heyu'))import('./heyu.js')
else if(new URLSearchParams(location.search).get('map')==='shop')import('./shop.js')
else import('./main.js')

