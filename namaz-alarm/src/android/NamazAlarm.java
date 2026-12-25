
package com.namazpro.alarm;

import android.app.AlarmManager;
import android.app.PendingIntent;
import android.content.Context;
import android.content.Intent;
import android.os.Build;
import org.apache.cordova.CordovaPlugin;
import org.apache.cordova.CallbackContext;
import org.json.JSONArray;
import org.json.JSONException;

public class NamazAlarm extends CordovaPlugin {

    @Override
    public boolean execute(
        String action,
        JSONArray args,
        CallbackContext callback
    ) throws JSONException {

        if (action.equals("schedule")) {
            int hour = args.getInt(0);
            int minute = args.getInt(1);
            String prayer = args.getString(2);

            AlarmManager manager =
                (AlarmManager) cordova.getActivity()
                .getSystemService(Context.ALARM_SERVICE);

            Intent intent = new Intent(
                cordova.getActivity(),
                NamazAlarmReceiver.class
            );

            intent.putExtra("prayer", prayer);

            PendingIntent pending = PendingIntent.getBroadcast(
                cordova.getActivity(),
                prayer.hashCode(),
                intent,
                PendingIntent.FLAG_UPDATE_CURRENT |
                PendingIntent.FLAG_IMMUTABLE
            );

            java.util.Calendar calendar =
                java.util.Calendar.getInstance();

            calendar.set(
                java.util.Calendar.HOUR_OF_DAY, hour
            );
            calendar.set(
                java.util.Calendar.MINUTE, minute
            );
            calendar.set(
                java.util.Calendar.SECOND, 0
            );

            if (calendar.getTimeInMillis() <=
                System.currentTimeMillis()) {
                calendar.add(
                    java.util.Calendar.DAY_OF_YEAR, 1
                );
            }

            if (Build.VERSION.SDK_INT >= 23) {
                manager.setExactAndAllowWhileIdle(
                    AlarmManager.RTC_WAKEUP,
                    calendar.getTimeInMillis(),
                    pending
                );
            } else {
                manager.setExact(
                    AlarmManager.RTC_WAKEUP,
                    calendar.getTimeInMillis(),
                    pending
                );
            }

            callback.success("Alarm scheduled");
            return true;
        }

        return false;
    }
}
