describe('Test events', function () {
    describe('Month and year dropdowns', function () {
        function checkSelection(value, dropdown, target, expected, done) {
            var input = $(getInput()).val(value);
            var picker = input.datetimepicker({inline: true}).data(PICKER);

            picker.one('generate.xdsoft', function () {
                var option = picker.find('.xdsoft_' + dropdown + 'select .xdsoft_option[data-value="' + target + '"]');
                simulateEvent('mousedown', option);
                expect(picker.getValue().getTime()).to.equal(expected.getTime());
                done();
            });
        }

        it('selects February 28 from January 31 in a common year', function (done) {
            checkSelection('2025/01/31 17:45', 'month', 1, new Date(2025, 1, 28, 17, 45), done);
        });

        it('selects February 29 from January 31 in a leap year', function (done) {
            checkSelection('2024/01/31 17:45', 'month', 1, new Date(2024, 1, 29, 17, 45), done);
        });

        it('stays in February when changing from leap day to a common year', function (done) {
            checkSelection('2024/02/29 17:45', 'year', 2025, new Date(2025, 1, 28, 17, 45), done);
        });

        it('keeps a day that exists in the selected month', function (done) {
            checkSelection('2025/01/15 17:45', 'month', 1, new Date(2025, 1, 15, 17, 45), done);
        });
    });

    describe('onSelectDate', function () {
        it('Should fired after user selected day', function (done) {
            var input= $(getInput()).val('2011/04/15');

            var picker = input.datetimepicker({
                onSelectDate: function (time, inp, evt) {
                    expect(picker).to.be.equal(this);
                    expect(time.getDate()).to.be.equal(17);
                    expect(time.getMonth()).to.be.equal(3);
                    expect(time.getFullYear()).to.be.equal(2011);
                    expect(inp[0]).to.be.equal(input[0]);
                    expect(evt.type).to.be.equal('click');
                    done();
                },
                format:	'Y/m/d'
            }).trigger('mousedown').data(PICKER);

            setTimeout(function () {
                var select = picker.find('td[data-date="17"][data-month="3"][data-year="2011"]');
                expect(select.length).to.be.equal(1);
                select.trigger('click');
            }, 100);
        });
    });
});