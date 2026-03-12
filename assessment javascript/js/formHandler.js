import {setItem, getItem} from './storage.js';

class CustomerFormHandler{

constructor(){

this.form = document.getElementById("guestForm");

this.form.addEventListener("submit",
(e)=>this.handleSubmit(e));

}

validate(data){

if(data.name.length < 3)
return "Name must be at least 3 characters";

if(!/^\d{10}$/.test(data.phone))
return "Phone must be 10 digits";

if(!/^\d{12}$/.test(data.aadhar))
return "Aadhar must be 12 digits";

if(data.address.trim()==="")
return "Address required";

if(data.purpose.trim()==="")
return "Purpose required";

return null;

}

handleSubmit(e){

e.preventDefault();

let data = {

name: name.value,
phone: phone.value,
email: email.value,
aadhar: aadhar.value,
checkin: checkin.value,
checkout: checkout.value,
adults: adults.value,
address: address.value,
purpose: purpose.value

};

let error = this.validate(data);

if(error){

alert(error);
return;

}

let guests = getItem("guests");

guests.push(data);

setItem("guests", guests);

alert("Guest Saved");

this.form.reset();

}

}

new CustomerFormHandler();