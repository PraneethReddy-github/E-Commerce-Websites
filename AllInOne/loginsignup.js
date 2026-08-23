const signUpButton = document.getElementById('signUp');
const signInButton = document.getElementById('signIn');
const container = document.getElementById('container');
signUpButton.addEventListener('click', () => {
	container.classList.add("right-panel-active");
});
signInButton.addEventListener('click', () => {
	container.classList.remove("right-panel-active");
});
function check1js(){
	var najs= document.getElementById("najs").value;
	var ejs= document.getElementById("ejs").value;
	var pjs= document.getElementById("pjs").value;
	var cpjs= document.getElementById("cpjs").value;
	if(najs==="")
	{
	alert("enter Your Name");
	return false;
	}
	else if(ejs==="")
	{
	alert("enter Your email");
	return false;
	}
	else if(pjs==="")
	{
	alert("enter Your Password");
	return false;
	}
	else if(cpjs==="")
	{
	alert("Confirm Your Password");
	return false;
	}
	else if(cpjs!==pjs)
	{
	alert("Password didnt match");
	return false;
	}
	else{
		return true;
	}
}
function checkjs(){
	var x= document.getElementById("emjs").value;
	var y= document.getElementById("passjs").value;
	if(x==="")
	{
	alert("enter email");
	return false;
	}
	else if(y==="")
	{
	alert("enter password");
	return false;
	}
	else{
		return true;
	}
}
