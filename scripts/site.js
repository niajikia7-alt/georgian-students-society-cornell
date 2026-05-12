// HAMBURGER MENU CODE
$("#hamburger-button").on("click", function() { // ← click event
  if ($("#nav-menu").hasClass("hidden")) { // ← element has css class
    $("#nav-menu").removeClass("hidden");
  } else {
    $("#nav-menu").addClass("hidden");
  }
}); // ← click event


// MODAL CODE
$("#event-photo-button-1").on("click", function() { // ← click event
  $("#modal-overlay").removeClass("hidden");
  $(".modal-photo").addClass("hidden");
  $("#modal-photo-1").removeClass("hidden");
}); // ← click event

$("#event-photo-button-2").on("click", function() { // ← click event
  $("#modal-overlay").removeClass("hidden");
  $(".modal-photo").addClass("hidden");
  $("#modal-photo-2").removeClass("hidden");
}); // ← click event

$("#event-photo-button-3").on("click", function() { // ← click event
  $("#modal-overlay").removeClass("hidden");
  $(".modal-photo").addClass("hidden");
  $("#modal-photo-3").removeClass("hidden");
}); // ← click event

$("#event-photo-button-4").on("click", function() { // ← click event
  $("#modal-overlay").removeClass("hidden");
  $(".modal-photo").addClass("hidden");
  $("#modal-photo-4").removeClass("hidden");
}); // ← click event

$("#event-photo-button-5").on("click", function() { // ← click event
  $("#modal-overlay").removeClass("hidden");
  $(".modal-photo").addClass("hidden");
  $("#modal-photo-5").removeClass("hidden");
}); // ← click event

$("#event-photo-button-6").on("click", function() { // ← click event
  $("#modal-overlay").removeClass("hidden");
  $(".modal-photo").addClass("hidden");
  $("#modal-photo-6").removeClass("hidden");
}); // ← click event

$("#close-modal-button").on("click", function() { // ← click event
  $("#modal-overlay").addClass("hidden");
  $(".modal-photo").addClass("hidden");
}); // ← click event


// PAGE LOAD NAV CODE
$(document).ready(function() { // ← page ready event
  if ($(window).width() < 768) {
    $("#nav-menu").addClass("hidden");
  } else {
    $("#nav-menu").removeClass("hidden");
  }
}); // ← page ready event


// RESIZE NAV CODE
$(window).on("resize", function() { // ← resize browser window event
  if ($(window).width() < 768) {
    $("#nav-menu").addClass("hidden");
  } else {
    $("#nav-menu").removeClass("hidden");
  }
}); // ← resize browser window event
