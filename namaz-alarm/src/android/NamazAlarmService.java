
package com.namazpro.alarm;

import android.app.Service;
import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.content.Context;
import android.content.Intent;
import android.media.MediaPlayer;
import android.net.Uri;
import android.os.Build;
import android.os.IBinder;

public class NamazAlarmService extends Service {

    private MediaPlayer player;

    private static final String CHANNEL_ID =
        "namaz_pro_alarm";

    @Override
    public void onCreate() {
        super.onCreate();
        createNotificationChannel();
    }

    private void createNotificationChannel() {
        if (Build.VERSION.SDK_INT >= 26) {
            NotificationChannel channel =
                new NotificationChannel(
                    CHANNEL_ID,
                    "Prayer Alarms",
                    NotificationManager.IMPORTANCE_HIGH
                );

            NotificationManager manager =
                getSystemService(NotificationManager.class);

            manager.createNotificationChannel(channel);
        }
    }

    @Override
    public int onStartCommand(
        Intent intent, int flags, int startId
    ) {

        String prayer = intent != null
            ? intent.getStringExtra("prayer")
            : "Prayer";

        if (prayer == null) prayer = "Prayer";

        Notification.Builder builder;

        if (Build.VERSION.SDK_INT >= 26) {
            builder = new Notification.Builder(this, CHANNEL_ID);
        } else {
            builder = new Notification.Builder(this);
        }

        Notification notification = builder
            .setContentTitle("Namaz Pro")
            .setContentText(prayer + " prayer time")
            .setSmallIcon(android.R.drawable.ic_lock_idle_alarm)
            .setOngoing(true)
            .build();

        startForeground(1001, notification);

        String audioUri = getSharedPreferences(
            "NamazAudio",
            Context.MODE_PRIVATE
        ).getString(prayer, null);

        if (audioUri != null) {
            try {
                if (player != null) {
                    player.release();
                }

                player = new MediaPlayer();
                player.setDataSource(
                    this, Uri.parse(audioUri)
                );

                player.setOnPreparedListener(
                    MediaPlayer::start
                );

                player.prepareAsync();

            } catch (Exception e) {
                e.printStackTrace();
            }
        }

        return START_STICKY;
    }

    @Override
    public void onDestroy() {
        if (player != null) {
            player.stop();
            player.release();
            player = null;
        }

        stopForeground(true);
        super.onDestroy();
    }

    @Override
    public IBinder onBind(Intent intent) {
        return null;
    }
}
