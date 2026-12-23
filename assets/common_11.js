
$(document).ready(function(){
	//top 
	$( '.all_top' ).hide();
	$( window ).scroll( function() {
		if ( $( this ).scrollTop() > 190 ) {
			$( '.all_top' ).fadeIn();
		} else {
			$( '.all_top' ).fadeOut();
		}
	} );		
	$( '.all_top' ).click( function() {
		$( 'html, body' ).animate( { scrollTop : 0 }, 400 );
		return false;
	} );

	openMenu();
	naviOpen();

	$( window ).scroll( function() {
		if ( $( this ).scrollTop() > 100 ) {
			$( 'a.top' ).fadeIn();
		} else {
			$( 'a.top' ).fadeOut();
		}
	} );		
	$( 'a.top' ).click( function() {
		$( 'html, body' ).animate( { scrollTop : 0 }, 400 );
		return false;
	} );

	
	//전체메뉴 초점 이탈 방지
	$('.typo button').blur(function () {
		$('.fullbox').attr("tabindex", 0).show().focus(); //포커스 레이어 이탈 방지
	});	
	
	//h_menu 메뉴 초점
	$('.ham button').focus(function () {
		$('.openMenu').hide(); //포커스 레이어 이탈 방지
		$('header').removeClass('open');
		$('header').css('height', '');
		$('header .depth01').removeClass('active');
	});		
	
	
	$(function(){
		var certiSlick = $('.busi_slick');

		certiSlick.slick({
			slideToShow: 1,
			infinite: false,
			fade: true,
			arrows: true,
		});

	});
	
	$(function(){
		var myslick = $('.mydata_slick');

		myslick.slick({
			 slidesToShow:3,
			slidesToScroll: 1,
			infinite: true,
			arrows: true,
			responsive: [ // 반응형 웹 구현 옵션
					{ 
						breakpoint: 960,
						settings: {	
							slidesToShow:2
						} 
					},
					{ 
						breakpoint: 640,
						settings: {	
							slidesToShow:1
						} 
					}
				] 
		}); 

	});
	

	$(function(){
		var certiSlick = $('.certi_slick');

		certiSlick.slick({
			slideToShow: 1,
			infinite: false,
			fade: true,
			arrows: true,
			dots:true,
		});

	});	

	// 탭 스크립트
	$(function(){
	  $(".level2, .level3, .level4, .level5").hide()
	  $(".basic_tab li a").click(function(){
		$(".level1, .level2, .level3, .level4, .level5").hide()
		target = $(this).attr("data-target")
		$(target).show()
	  })//click

	  $(".basic_tab li").click(function(){
		$(".basic_tab li").removeClass("on");
		$(".basic_tab li a").attr("title",'');
		$(this).addClass("on");
		$(this).children('a').attr("title",'선택됨');
	  })
	})//ready
	
	$("ul.conduct_list > li > a").attr("title",'닫힘');
	$("ul.conduct_list > li > a").on("click",function() {
		var depth = $(this).parent("li");
		$("ul.conduct_list > li > a").attr("title",'닫힘');
		if(depth.is(".on")){
			depth.removeClass("on");
			$(this).attr("title",'닫힘');
			$(this).next("div.conduct_box").slideUp();
		}else{
			$("ul.conduct_list > li").removeClass("on");
			$(this).attr("title",'열림');
			$("div.conduct_box").slideUp();
			depth.addClass("on");
			$(this).next("div.conduct_box").slideDown();
		}
	});
	


	$("ul.faq_list > li > a").attr("title",'닫힘');
	$(function(){
		$("ul.faq_list > li > a").on("click",function() {
			var depth = $(this).parent("li");
			$("ul.faq_list > li > a").attr("title",'닫힘');
			if(depth.is(".on")){
				depth.removeClass("on");
				$(this).attr("title",'닫힘');
				$(this).next("div.faq_box").slideUp();
			}else{
				$("ul.faq_list > li").removeClass("on");
				$(this).attr("title",'열림');
				$("div.faq_box").slideUp();
				depth.addClass("on");
				$(this).next("div.faq_box").slideDown();
			}
		});
	});


	/*$("ul.eduVideo > li:not(.on) > a").attr("title",'닫힘');
	$("ul.eduVideo > li.on > div.video-container").show();
	$(function(){
		$("ul.eduVideo > li > a").on("click",function() {
			var depth = $(this).parent("li");
			$("ul.eduVideo > li > a").attr("title",'닫힘');
			if(depth.is(".on")){
				depth.removeClass("on");
				$(this).attr("title",'닫힘');
				$(this).next("div.video-container").slideUp();
			}else{
				$("ul.eduVideo > li").removeClass("on");
				$(this).attr("title",'열림');
				$("div.video-container").slideUp();
				depth.addClass("on");
				$(this).next("div.video-container").slideDown();
			}
		});
	});*/

});

$(window).resize(function(){
	openMenu();
});

function naviOpen() { //네비게이션 스크립트
	$('.navigation li').focus(function(){
		$('.navigation > li > ul').hide();
		$(this).addClass("naviOpen");
		$(this).children('ul').slideToggle(250);
	})

	$('.navigation > li > ul > ol:last-child a').blur(function(){
		$('.navigation > li > ul').hide();
		$(this).removeClass("naviOpen");
	})

	$('html').click(function(e){
		if(!$(e.target).hasClass("naviOpen")){
			$('.navigation > li > ul').hide();
		}
	})
};

function openMenu() { //상단 오픈메뉴
	var ww = $(window).width();

	$('.openMenu').css({'width':(ww) + 'px'});
	
	$(".h_menu li").mouseover(function () {
		$('header').addClass('open');
		var menuHeight = $(this).find('.openMenu').outerHeight();

		$(this).children(".openMenu").stop().fadeIn(250);
		$('header').css('height', 105 + menuHeight);
		if (windowsize <= 1300) {	
			$('header').css('height', 95 + menuHeight);
		}


	}).mouseleave(function () {
		$('header').removeClass('open');
		$(this).children(".openMenu").stop().fadeOut(250);
		$('header').css('height','');
	});

	$(".depth01 a").focus(function () {
		$('header').addClass('open');
		$(".depth01").removeClass("active");
		$(this).parent('p').addClass("active");
		var menuHeight = $(this).parent().parent().find('.openMenu').outerHeight();
		$(".openMenu").stop().fadeOut(250);
		$(this).parent().next(".openMenu").stop().fadeIn(250);
		$('header').css('height', 105 + menuHeight);
		if (windowsize <= 1300) {	
			$('header').css('height', 95 + menuHeight);
		}
	}) .mouseleave(function () {
		$(".depth01").removeClass("active");
	});	
};


$(function(){
	$(".lmn > li.on .depth02").show();
	$("ul.lmn li:has(.depth02)").children("a").addClass("more"); //하위메뉴 있을때 + 표시

	//레프트메뉴 조작
	$("ul.lmn > li > a").on("click",function() {
		var depth = $(this).parent("li");
		if(depth.is(".on")){
			depth.removeClass("on");
			$(this).next().children("ul.depth02").slideUp();
			$(this).attr("title","닫힘") ;
		}else{
			$("ul.lmn > li").removeClass("on");
			$("a[title = '열림']").attr("title","닫힘") ;
			depth.addClass("on");
			$("ul.depth02").slideUp();
			$(this).next().children("ul.depth02").slideDown();
			$(this).attr("title","열림"); 
		}

	});
});


$(document).ready(function(){
	openMenu();
	openSearch();
	naviOpen();
	moreClose();

	$( window ).scroll( function() {
		if ( $( this ).scrollTop() > 100 ) {
			$( 'a.top' ).fadeIn();
		} else {
			$( 'a.top' ).fadeOut();
		}
	} );		
	$( 'a.top' ).click( function() {
		$( 'html, body' ).animate( { scrollTop : 0 }, 400 );
		return false;
	} );

	$('.share').click(function(){
		$(this).parent().toggleClass("on");
	});
	
	//전체메뉴 초점 이탈 방지
	$('.typo button').blur(function () {
		$('.fullbox').attr("tabindex", 0).show().focus(); //포커스 레이어 이탈 방지
	});	
	
	//h_menu 메뉴 초점 이탈 방지
	$('.h_menu li:last-child .openMenu .depth_list li:last-child ul li:last-child a').blur(function () {
		$('.openMenu').hide(); //포커스 레이어 이탈 방지
	});		
	
});

$(window).resize(function(){
	openMenu();
	sizeHidden();
	openSearch();
});


function openSearch() { //상단 검색버튼
	var width_size = window.outerWidth;
	if (width_size < 960) {
		$('.h_search_box').hide();
	}else{
		$('.hl_menu .search button').off().on('click', function() {
			$('.h_search_box').fadeIn(350);
			$('header').addClass("on");
		});
		
		$('.h_search_box .close').off().on('click', function() {
			$('.h_search_box').fadeOut(350);
			$('header').removeClass("on");
		});
		
		$('.h_search_box .search_go').off().on('click', function() {
			moveSearch();
		});
		
		$('.h_search_box #h_search').off().on('keypress', function(e) {
			if(e.keyCode == 13) {
				moveSearch();
			}
		});
	}
};

function moveSearch() { // 상단 검색버튼 처리
	var keyword = $("#h_search");
	if(keyword.val() == "") {
		alert("검색어를 입력해주세요.");
		keyword.focus();
		return false;
	}
	
	location.href = "/kr/search/searchList.do?searchKeyword=" + keyword.val();
}

function naviOpen() { //네비게이션 스크립트
	$('.navigation li').focus(function(){
		$('.navigation > li > ul').hide();
		$(this).addClass("naviOpen");
		$(this).children('ul').slideToggle(250);
	})

	$('.navigation > li > ul > ol:last-child a').blur(function(){
		$('.navigation > li > ul').hide();
		$(this).removeClass("naviOpen");
	})

	$('html').click(function(e){
		if(!$(e.target).hasClass("naviOpen")){
			$('.navigation > li > ul').hide();
		}
	})
};


function moreClose() { //more * close 
	$(".mc_btn a").click(function(){  							

		var btn = $(this).parent("p");

		btn.parents().find(".mc_btn a").text("Read more");

		$(this).text("Read more");
		$(".info_box").slideUp(300);
		$(".pb_list").removeClass("on"); 

		if(!btn.prev(".info_box").is(":visible")){	
			btn.parents().find(".mc_btn a").text("Read more");
			$(this).text("Close");
			btn.prev(".info_box").slideDown(300);
			btn.parent(".right").parent(".pb_list").addClass("on");

			btn.parents(".pb_list.on").find(".info_box").attr("tabindex", 0).show().focus(); //웹접근성 초점이동
		}
	});
};


function sizeHidden() {

	 var width_size = window.outerWidth;
	  
	  // 960 이하 ifo_box 숨기기
	  if (width_size < 960) {
		$(".pb_list.on .info_box").hide();
	  } else {
		$(".pb_list.on .info_box").show();
	  }
};

function postcode() {
    new daum.Postcode({
        oncomplete: function(data) {
			try {
				rtnPostcode(data);
			}
			catch (e){
				//ignore
			}
        }
    }).open();
}

// footer 에서 사용
function f_postcode() {
    new daum.Postcode({
        oncomplete: function(data) {
			try {
				f_rtnPostcode(data);
			}
			catch (e){
				//ignore
			}
        }
    }).open();
}

// 폼값 클리어
function clearForm(oForm) {

	var frm_elements = oForm.elements;
	for (i = 0; i < frm_elements.length; i++){
		field_type = frm_elements[i].type.toLowerCase();
		switch (field_type){
			case "text":
			case "password":
			case "textarea":
			case "hidden":
				frm_elements[i].value = "";
			break;

			case "radio":
			case "checkbox":
				if (frm_elements[i].checked){
					frm_elements[i].checked = false;
				}
				break;
			case "select-one":
			case "select-multi":
				//frm_elements[i].selectedIndex = 0;
				break;
			default:
			break;
		}
	}
}

// 폼값 클리어
function clearForm2(oForm) {

	var frm_elements = oForm.elements;
	for (i = 0; i < frm_elements.length; i++){
		field_type = frm_elements[i].type.toLowerCase();
		switch (field_type){
			case "text":
			case "password":
			case "textarea":
				frm_elements[i].value = "";
			break;

			case "radio":
			case "checkbox":
				if (frm_elements[i].checked){
					frm_elements[i].checked = false;
				}
				break;
			case "select-one":
			case "select-multi":
				//frm_elements[i].selectedIndex = 0;
				break;
			default:
			break;
		}
	}
}


function setCookie(name,value,expiredays) { 
	var today = new Date();
	today.setDate(today.getDate()+expiredays);
	document.cookie = name + "=" + escape(value) + "; path=/; expires=" + today.toGMTString() + ";";
}

function getCookie( name ) {
	var nameOfCookie = name + "="; 
	var x = 0; 
	while ( x <= document.cookie.length ) 
	{ 
		var y = (x+nameOfCookie.length); 
		if ( document.cookie.substring( x, y ) == nameOfCookie ) { 
			if ( (endOfCookie=document.cookie.indexOf( ";", y )) == -1 ) 
				endOfCookie = document.cookie.length; 
			return unescape( document.cookie.substring( y, endOfCookie ) ); 
		} 
		x = document.cookie.indexOf( " ", x ) + 1; 
		if ( x == 0 ) 
		break; 
	} 
	return ""; 
}

function readCookie( cookie, id, pwd, chkbox ) {
	if(getCookie(cookie)!=false){
		$("#" + chkbox).attr("checked", true);
		$("#" + chkbox).parent().addClass("checked");
		$("#" + id).val(getCookie(cookie));
		$("#" + pwd).focus();
	}else{
		$("#" + id).focus();
	}
}

function deleteCookie(cookieName) {
	var expireDate = new Date();
	expireDate.setDate( expireDate.getDate() - 1 );
	document.cookie = cookieName + "= " + "; expires=" + expireDate.toGMTString() + "; path=/";
}

function submit(action, pageNo) {
	if(action != "") {
		$("#schFrm").attr("action", action);
	}
	$("#pageIndex").val(pageNo);
	$("#schFrm").submit();
}

function fnLinkPage(pageNo) {
	submit("", pageNo);
}

function fnLinkView(bbsIdx) {
	$("#schFrm input[name=bbsIdx]").val(bbsIdx);
	$("#schFrm").attr("action", "boardView.do");
	$("#schFrm").submit();
	$("#schFrm").attr("action", "boardList.do");
}

function fnLinkList() {
	$("#schFrm input[name=bbsIdx]").val("");
	$("#schFrm").attr("action", "boardList.do");
	$("#schFrm").submit();
}

var isAllChecked = false;
$(document).ready(function() {
	$("#orderBy, #pageUnit").change(function() {
		submit("", 1);
	});

	$("#all").click(function() {
		if(isAllChecked) {
			isAllChecked = false;
			$("input[type='checkbox']").prop("checked", isAllChecked);
		}
		else {
			isAllChecked = true;
			$("input[type='checkbox']").prop("checked", isAllChecked);
		}
	});
	
	$("#searchKeyword").keyup(function(e) {
		var code = e.keyCode;
		if(code == 13) {
			submit("", 1);
		}
	});
});

function chkLength(obj, min, max) {
	if(obj.val().length < min || obj.val().length > max) {
		return false;
	}
	else {
		return true;
	}
}

function getInt(val, default_val) {
	if($.isNumeric(val)) {
		return val * 1;
	}
	else {
		alert("숫자형 파라미터가 아닙니다.");
		return default_val;
	}
}

function numChk(str){
	han=/[ㄱ-힣]/g;
	chk_han=str.match(han);
	
	eng = /[a-zA-Z]/;
	chk_eng=str.match(eng);
	
	xmr =/^[#\&\+\%@=\/\\\:;,\.\^`~\|\!\?\*$#()\[\]\{\}\\s]/;
	chk_xmr=str.match(xmr);
	
	if((chk_han == null) && (chk_eng == null) && (chk_xmr == null)){
		return true;
	}else{
		return false;
	}
}

function hanChk(str){
	han=/[ㄱ-힣]/g;
	chk_han=str.match(han);
	
	if(chk_han != null){
		return true;
	}else{
		return false;
	}
}

//이메일 유효성 체크 (뒤)
function checkEmailName(str) {
    reg = /^((\w|[\-\.])+)\.([A-Za-z]+)$/;
    
    if (str.search(reg) == -1) {
		return true;
	}else{
		return false;
	}
}

//search date
function setDate(addM,addY,reval1,reval2){
	
	var date = new Date();
	var sdate;
	var edate;
	
	edate = formatDate(date);
	
	date.setFullYear(date.getFullYear(), (date.getMonth() - addM), (date.getDate() - addY));		
	sdate = formatDate(date);
		
	if(addM == "" && addY == ""){
		sdate = "";
		edate = "";
	}	
	
	$("#"+reval1).val(sdate);
	$("#"+reval2).val(edate);
}

//search formatDate
function formatDate(date){
	var y = date.getFullYear();
	var m = date.getMonth() + 1;
	var d = date.getDate();
	
	if(m < 10) { m = "0" + m; }
	if(d < 10) { d = "0" + d; }
	
	var sdate = y+""+m+""+d;
	
	return sdate;
}

var link = document.location.href;
var menuStr = $("title").html();
var snsTxt = "";
function sns(snsType) {
	if(snsType != '') {
		sendSns(snsType, link, snsTxt);
	}
}

function sendSns(sns, url, txt) {
	
	// URL Encoding
    var _url = encodeURIComponent(url);
    var _txt = encodeURIComponent(txt);
    var _tit = encodeURIComponent('[서울기술연구원]');
    var _br  = encodeURIComponent('\r\n');
    var _menuName = encodeURIComponent(menuStr);
    
    // SNS Share info
    var o;
    switch(sns) {
    	case 'blog':
            o = {
                method:'popup',
                url:"https://share.naver.com/web/shareView.nhn?url=" + _url + "&title=" + _menuName
            };
            break;
            
        case 'facebook':
            o = {
                method:'popup',
                url:'https://www.facebook.com/sharer/sharer.php?u='+_url
            };
            break;
            
        case 'twitter':
        	_txt = _tit + _br + _txt;
            o = {
                method:'popup',
                url:'https://twitter.com/intent/tweet?text=' + _txt + '&url=' + _url
            };
            break;
            
        default:
            alert('지원하지 않는 SNS입니다.');
            return false;
    }
 
    switch(o.method) {
        case 'popup':
        	var windowW = 600;
            var windowH = 450;
            var left = (window.screen.width - windowW) / 2;
            var top = (window.screen.height - windowH) / 2;
            
            window.open(o.url, "", "_blank,width="+windowW+"px, height="+windowH+"px, left="+left+", top="+top+"");
            break;
    }
}

function fnInit(val) {
	var message = val;
	if (message != "" && message != null) {
        alert(message);
	}
}

function fn_download(srv,usr,folder){
	var url = "/fileDownload.do?srvFile="+srv+"&usrFile="+usr+"&folder="+folder;
	location.href = url;
}

function turnOn(year) {
	if(year == "2026"){
		$("#busi2026").show();
		$("#busi2023").hide();
		$("#busi2024").hide();
		$("#busi2025").hide();
	} else if(year == "2025"){
		$("#busi2025").show();
		$("#busi2023").hide();
		$("#busi2024").hide();
		$("#busi2026").hide();
	} else if(year == "2024"){
		$("#busi2024").show();
		$("#busi2023").hide();
		$("#busi2025").hide();
		$("#busi2026").hide();
	} else if(year == "2023"){
		$("#busi2023").show();
		$("#busi2024").hide();
		$("#busi2025").hide();
		$("#busi2026").hide();
	}
}



