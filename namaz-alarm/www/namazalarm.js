
var NamazAlarm = {

    schedule: function(hour, minute, prayer, success, error) {
        if (!window.cordova) {
            if (error) error("Cordova is not ready");
            return;
        }

        cordova.exec(
            success || function() {},
            error || function() {},
            "NamazAlarm",
            "schedule",
            [hour, minute, prayer]
        );
    }

};

module.exports = NamazAlarm;
