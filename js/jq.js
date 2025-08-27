
const header = document.querySelector('.header');
window.addEventListener('scroll', function () {
    if (window.scrollY >= 100) {
        $('.header').addClass('header--scrolling');
    } else {
        $('.header').removeClass('header--scrolling');
    }
});




$('.answers__form > div:nth-child(3), .answers__form > div:nth-child(4)').on('click', function () {
    const $checkbox = $(this).find('input[type="checkbox"]');
    const $text = $(this).find('input[type="text"]');

    if ($checkbox.prop('checked')) {
        $text.attr('placeholder', "");
    }

    if ($text.prop('focus')) {
        $text.attr('placeholder', "");

    } else {
        $text.attr('placeholder', "3 дня");
    }
});




function ToNext(btn, to) {

    ppBox = btn.closest('.answers').find('.ppBox');


    if (to == 'next') {
        if (ppBox.find('.blookAns.activeStep input[required]').length) {
            let ck = ppBox.find('.blookAns.activeStep  input[required]');
            if (ck.is(':checked')) {
                ppBox.find('.answers__span-wrap:last-child').removeClass('hint')
                console.log('инпут выбран, идём далее');
            } else {
                console.log('не выбран ни чего, стоп');
                ppBox.find('.answers__span-wrap:last-child ').addClass('hint');
                return;
            }
        }
    }


    if (ppBox.find('.activeStep').length) {
        cureStep = Number(ppBox.find('.activeStep').data('step'));
    } else {
        cureStep = 0;
    }

    if (to == 'next') {
        cureStep = cureStep + 1;
    } else {
        cureStep = cureStep - 1;
    }




    if (ppBox.find('[data-step="' + cureStep + '"]').length) {
        ppBox.find('.activeStep').removeClass('activeStep');
        ppBox.find('[data-step="' + cureStep + '"]').addClass('activeStep');

    }

    number = $('.activeStep').data('step');
    $('.answers__form-one span:first-Child').text('Вопрос ' + number);

    text = $('.activeStep').data('qwst');

    $('.answers__form-one span:last-Child').text(text);


    sum = $('.answers__form > div:last-child').data('step');
    if (cureStep == sum) {
        $('.answers__form-one .fs17, .answers__form-one .fs30').css('display', 'none');
    } else {
        $('.answers__form-one .fs17, .answers__form-one .fs30').removeAttr('style');
    }


    chengeProgressBar(cureStep, qwestcount);
}



$(window).on('load resize', function () {
    var height = $("header.header").innerHeight() + 'px';
    $('body').css('--header-height', height);
    $('.animCont').addClass('onanim');
});




function chengeProgressBar(qreSt, allSt) {
    qreSt = qreSt - 1;
    allSt = allSt - 1;
    data = qreSt / (allSt / 100);

    val = data - 100;
    data = Math.round(data)

    if (qreSt <= allSt && qreSt >= 0) {
        $('.quiz__progress g').html(data + '%');
        $('.quiz__progress').css('--progress', val + '%');
    }
}

function howmQwest(elem) {
    return $(elem).length;
}

qwestcount = howmQwest('.blookAns');

chengeProgressBar(1, qwestcount);




















































