
console.log('aecvjg')


function ToNext(btn, to) {

    ppBox = btn.closest('.someclass').find('.ppBox');
    console.log(ppBox)

    if (ppBox.find('.activeStep').length) {
        cureStep = Number(ppBox.find('.activeStep').data('step'));
        console.log('ppBox')
    } else {
        cureStep = 0;
    }

    if (to == 'next') {
        cureStep = cureStep + 1;
    } else {
        cureStep = cureStep - 1;
    }
    console.log(ppBox.find('[data-step="' + cureStep + '"]').length)

    if (ppBox.find('[data-step="' + cureStep + '"]').length) {
        ppBox.find('.activeStep').removeClass('activeStep');
        ppBox.find('[data-step="' + cureStep + '"]').addClass('activeStep');

        console.log('вышло')

    } else {

        console.log('Не вышло')
    }

    number = $('.activeStep').data('step');
    $('.answers__form-one span:first-Child').text('Вопрос ' + number);
    console.log(number)


    text = $('.activeStep').data('qwst');

    $('.answers__form-one span:last-Child').text(text);
    console.log(text)
}