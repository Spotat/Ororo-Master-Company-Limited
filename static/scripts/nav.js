function openNav() {
    document.getElementById("sideNav").style.display = "flex";
    // document.getElementById("sideNav").style.flexDirection = "column";
    document.getElementById("sideNav").style.width = "100%";
    document.getElementById('openNav').style.display = 'none'
    document.getElementById('closeNav').style.display = 'block'
    document.getElementById("sideNav").style.height = "100%";
    document.getElementById("sideNav").style.zIndex = "99";
    document.getElementById("sideNav").style.opacity = "1";
    document.getElementById("sideNav").style.transform = "translateY(0)";
}
function closeNav() {
    document.getElementById("sideNav").style.display = "none";
    document.getElementById("sideNav").style.zIndex = "-99";
    document.getElementById('openNav').style.display = 'block'
    document.getElementById('closeNav').style.display = 'none'
    document.getElementById("sideNav").style.height = "0%";
    document.getElementById("sideNav").style.opacity = "0";
    document.getElementById("sideNav").style.transform = "translateY(-200%)";
}
