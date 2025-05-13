import {
  pgTable,
  varchar,
  integer,
  serial,
  boolean,
  text,
  date,
  timestamp,
  index,
  real,
  jsonb,
} from 'drizzle-orm/pg-core';

//
// TABLE: web_main
//
export const event = pgTable(
  'event',
  {
    id: serial('id').primaryKey(),
    uniqueId: varchar('uniqueId', { length: 255 }),
    visitorId: varchar('visitorId', { length: 255 }),
    sessionId: varchar('sessionId', { length: 255 }),
    name: varchar('name', { length: 255 }),
    datapoints: jsonb('datapoints'),
    timestamp: timestamp('created_at'),
  },
  (table) => ({
    userSessionIndex: index('idx_user_event').on(
      table.uniqueId,
      table.visitorId,
      table.sessionId,
    ),
  }),
);

//
// TABLE: web_data_aggregation
//
export const webDataAggregation = pgTable('web_data_aggregation', {
  uniqueId: varchar('uniqueId', { length: 50 }).primaryKey(),
  timestamp: timestamp('created_at'),
  visitorId: varchar('visitorId', { length: 100 }),
  sessionId: varchar('sessionId', { length: 100 }),
  identities: jsonb('identitiesjson'),
  socialmedia: jsonb('socialmediajson'),
  bargadData: jsonb('bargadDatajson'),
});

//
// TABLE: all_rules
//
export const allRules = pgTable('all_rules', {
  id: serial('id').primaryKey(),
  name: varchar('name', { length: 100 }),
  description: text('description'),
  category: varchar('category', { length: 100 }),
  identifier: varchar('identifier', { length: 100 }).default('default'), // change to isCustom as boolean value
  weightage: integer('weightage'), //check small int data type
  blocker: boolean('blocker'),
  isEditable: boolean('isEditable'), //can be removed
  isDeleteable: boolean('isDeleteable'), // can be removed
  isBlocker: boolean('isBlocker'),
  isEnabled: boolean('isEnabled'), // can be removed
  file_name: varchar('file_name', { length: 255 }),
  function_name: varchar('function_name', { length: 255 }),
});

//also see for customrules

//
// TABLE: whitelisted_host
//
export const whitelistedHost = pgTable('whitelisted_host', {
  id: serial('id').primaryKey(),
  uniqueid: varchar('uniqueid', { length: 255 }),
  host: varchar('host', { length: 255 }),
});

//
// TABLE: case_table
//
export const caseTable = pgTable('case_table', {
  id: serial('id').primaryKey(),
  assignee: varchar('assignee', { length: 255 }),
  risk_category: varchar('risk_category', { length: 100 }),
  start_date: date('start_date'),
  due_date: date('due_date'),
  unique_id: varchar('unique_id', { length: 255 }),
  estimated_time: timestamp('estimated_time'),
  overall_classification: varchar('overall_classification', { length: 100 }),
  action: varchar('action', { length: 255 }),
  status: varchar('status', { length: 255 }).default('New'),
  created_at: timestamp('created_at').defaultNow(),
  updated_at: timestamp('updated_at'),
  description: text('description'),
  email: varchar('email', { length: 255 }),
  state: varchar('state', { length: 100 }),
  end_time: timestamp('end_time'),
  closed_time: timestamp('closed_time'),
});

//
// TABLE: case_rules
//
export const caseRules = pgTable('case_rules', {
  id: serial('id').primaryKey(),
  case_id: integer('case_id')
    .notNull()
    .references(() => caseTable.id),
  rule_id: integer('rule_id')
    .notNull()
    .references(() => allRules.id),
  score: real('score'), // ✅ Replaced float4 with real
});

//
// TABLE: case_summary_info
//
export const caseSummaryInfo = pgTable('case_summary_info', {
  id: serial('id').primaryKey(),

  dark_red_new: integer('dark_red_new').default(0),
  dark_red_opened: integer('dark_red_opened').default(0),
  dark_red_in_progress: integer('dark_red_in_progress').default(0),
  dark_red_closed: integer('dark_red_closed').default(0),

  red_new: integer('red_new').default(0),
  red_opened: integer('red_opened').default(0),
  red_in_progress: integer('red_in_progress').default(0),
  red_closed: integer('red_closed').default(0),

  amber_new: integer('amber_new').default(0),
  amber_opened: integer('amber_opened').default(0),
  amber_in_progress: integer('amber_in_progress').default(0),
  amber_closed: integer('amber_closed').default(0),

  green_new: integer('green_new').default(0),
  green_opened: integer('green_opened').default(0),
  green_in_progress: integer('green_in_progress').default(0),
  green_closed: integer('green_closed').default(0),

  light_green_new: integer('light_green_new').default(0),
  light_green_opened: integer('light_green_opened').default(0),
  light_green_in_progress: integer('light_green_in_progress').default(0),
  light_green_closed: integer('light_green_closed').default(0),

  total_new_case: integer('total_new_case').default(0),
  total_opened_case: integer('total_opened_case').default(0),
  total_in_progress_case: integer('total_in_progress_case').default(0),
  total_closed_case: integer('total_closed_case').default(0),
});

//
// TABLE: assignee
//
export const assigneeTable = pgTable('assignee', {
  id: serial('id').primaryKey(),
  assignee: varchar('assignee', { length: 255 }),
});

//
// TABLE: user
//
export const users = pgTable('user', {
  id: serial('id').primaryKey(),

  username: varchar('username', { length: 255 }).notNull().unique(),

  email: varchar('email', { length: 255 }).unique(),

  password: varchar('password', { length: 255 }).notNull(),

  // role: varchar('role', { length: 50 }).notNull().default('user'),

  isActive: boolean('isActive').notNull().default(true),

  lastLogin: timestamp('lastLogin', { withTimezone: true }),

  createdAt: timestamp('createdAt', { withTimezone: true })
    .notNull()
    .defaultNow(),

  updatedAt: timestamp('updatedAt', { withTimezone: true })
    .notNull()
    .defaultNow(),
});

// import {
//   mysqlTable,
//   varchar,
//   decimal,
//   int,
//   boolean,
//   json,
//   datetime,
//   serial,
// } from 'drizzle-orm/mysql-core';
// import { sql } from 'drizzle-orm';

// // // Common columns for all tables
// const commonColumns = {
//   uniqueId: varchar('unique_id', { length: 255 }).notNull(),
//   visitorId: varchar('visitor_id', { length: 255 }).notNull(),
//   sessionId: varchar('session_id', { length: 255 }).notNull(),
//   // To:
//   createdAt: datetime('created_time', { mode: 'date' }).default(
//     sql`CURRENT_TIMESTAMP`,
//   ),
// };

// // // Web Main Table
// export const webMainTable = mysqlTable('web_main', {
//   id: serial('id').primaryKey(),
//   eventName: varchar('event_name', { length: 255 }),
//   ...commonColumns,
//   pageName: varchar('page_name', { length: 255 }),
//   reasons: varchar('reasons', { length: 255 }),
//   riskAnalysisScore: decimal('risk_analysis_score', {
//     precision: 10,
//     scale: 2,
//   }),
//   languages: varchar('languages', { length: 255 }),
//   plugins: varchar('plugins', { length: 255 }),
//   canvasSupported: boolean('canvas_supported'),
//   value: varchar('value', { length: 255 }),
//   cookies: varchar('cookies', { length: 255 }),
//   deviceMemory: varchar('device_memory', { length: 255 }),
//   displaySettingsResolution: varchar('display_settings_resolution', {
//     length: 255,
//   }),
//   displaySettingsMaxTouchPoints: varchar('display_settings_max_touch_points', {
//     length: 255,
//   }),
//   displaySettingsColorDepth: varchar('display_settings_color_depth', {
//     length: 255,
//   }),
//   doNotTrack: varchar('do_not_track', { length: 255 }),
//   formId: varchar('form_id', { length: 255 }),
//   timeTaken: decimal('time_taken', { precision: 10, scale: 2 }),
//   webGLVendorAndRenderer: varchar('webgl_vendor_and_renderer', { length: 255 }),
//   graphicCardDataRenderer: varchar('graphic_card_data_renderer', {
//     length: 255,
//   }),
//   locationDataPermission: varchar('location_data_permission', { length: 255 }),
//   locationDataLatitude: decimal('location_data_latitude', {
//     precision: 10,
//     scale: 6,
//   }),
//   locationDataLongitude: decimal('location_data_longitude', {
//     precision: 10,
//     scale: 6,
//   }),
//   elmentId: varchar('elment_id', { length: 255 }),
//   downlinkSpeed: decimal('downlink_speed', { precision: 10, scale: 2 }),
//   rtt: varchar('rtt', { length: 255 }),
//   connectionType: varchar('connection_type', { length: 255 }),
//   numberOfCores: varchar('number_of_cores', { length: 255 }),
//   osVersion: varchar('os_version', { length: 255 }),
//   osType: varchar('os_type', { length: 255 }),
//   permissionsEnabledStorage: varchar('permissions_enabled_storage', {
//     length: 255,
//   }),
//   permissionsEnabledNotifications: varchar(
//     'permissions_enabled_notifications',
//     { length: 255 },
//   ),
//   permissionsEnabledLocation: varchar('permissions_enabled_location', {
//     length: 255,
//   }),
//   permissionsEnabledVideo: varchar('permissions_enabled_video', {
//     length: 255,
//   }),
//   permissionsEnabledAudio: varchar('permissions_enabled_audio', {
//     length: 255,
//   }),
//   browser: varchar('browser', { length: 255 }),
//   private: boolean('private'),
//   orientation: varchar('orientation', { length: 255 }),
//   event: varchar('event', { length: 255 }),
//   src: varchar('src', { length: 255 }),
//   type: varchar('type', { length: 255 }),
//   storageKey: varchar('storage_key', { length: 255 }),
//   storageEventOldValue: varchar('storage_event_old_value', { length: 255 }),
//   storageEventNewValue: varchar('storage_event_new_value', { length: 255 }),
//   clearedKeys: varchar('cleared_keys', { length: 255 }),
//   timeSpentInSeconds: decimal('time_spent_in_seconds', {
//     precision: 10,
//     scale: 2,
//   }),
//   timeZone: varchar('time_zone', { length: 255 }),
//   timeZoneOffset: varchar('time_zone_offset', { length: 255 }),
//   startY: decimal('start_y', { precision: 10, scale: 2 }),
//   startX: decimal('start_x', { precision: 10, scale: 2 }),
//   endX: decimal('end_x', { precision: 10, scale: 2 }),
//   endY: decimal('end_y', { precision: 10, scale: 2 }),
//   pressure: varchar('pressure', { length: 255 }),
//   deviceType: varchar('device_type', { length: 255 }),
//   userAgent: varchar('user_agent', { length: 512 }),
//   platform: varchar('platform', { length: 255 }),
//   windowEventType: varchar('window_event_type', { length: 255 }),
//   resizingFactor: varchar('resizing_factor', { length: 255 }),
//   screenX: decimal('screen_x', { precision: 10, scale: 2 }),
//   scrrenY: decimal('scrren_y', { precision: 10, scale: 2 }),
//   duration: decimal('duration', { precision: 10, scale: 2 }),
//   submitId: varchar('submit_id', { length: 255 }),
//   otpAttempts: decimal('otp_attempts', { precision: 10, scale: 2 }),
//   tabOpenTime: varchar('tab_open_time', { length: 255 }),
//   nonZeroReadingCount: decimal('non_zero_reading_count', {
//     precision: 10,
//     scale: 2,
//   }),
//   opened: decimal('opened', { precision: 10, scale: 2 }),
//   closed: decimal('closed', { precision: 10, scale: 2 }),
// });

// // Audio Devices Table
// export const audioDevicesTable = mysqlTable('audio_devices', {
//   id: serial('id').primaryKey(),
//   ...commonColumns,
//   groupId: varchar('group_id', { length: 255 }).notNull(),
//   audioDeviceId: varchar('audio_device_id', { length: 255 }).notNull(),
//   audioLabel: varchar('audio_label', { length: 255 }),
// });

// // HTML Elements Table
// export const htmlElementsTable = mysqlTable('html_elements', {
//   id: serial('id').primaryKey(),
//   // ...commonColumns,
//   tagName: varchar('tag_name', { length: 255 }).notNull(),
//   src: varchar('src', { length: 255 }),
//   className: varchar('class_name', { length: 255 }),
//   htmlId: varchar('html_id', { length: 255 }),
// });

// // Media Devices Table
// export const mediaDevicesTable = mysqlTable('media_devices', {
//   id: serial('id').primaryKey(),
//   ...commonColumns,
//   kind: varchar('kind', { length: 255 }),
//   deviceId: varchar('device_id', { length: 255 }).notNull(),
//   label: varchar('label', { length: 255 }),
// });

// // Fonts Table
// export const fontsTable = mysqlTable('fonts', {
//   id: serial('id').primaryKey(),
//   ...commonColumns,
//   fontName: varchar('font_name', { length: 255 }).notNull(),
//   unicodeRange: varchar('unicode_range', { length: 255 }),
//   weight: varchar('weight', { length: 255 }),
//   stretch: varchar('stretch', { length: 255 }),
//   style: varchar('style', { length: 255 }),
// });

// // Pinch Zoom Table
// export const pinchZoomTable = mysqlTable('pinch_zoom', {
//   id: serial('id').primaryKey(),
//   ...commonColumns,
//   zoomType: varchar('zoom_type', { length: 255 }),
//   pinchStartX1: decimal('pinch_start_x1', { precision: 10, scale: 2 }),
//   pinchStartX2: decimal('pinch_start_x2', { precision: 10, scale: 2 }),
//   pinchStartY1: decimal('pinch_start_y1', { precision: 10, scale: 2 }),
//   pinchStartY2: decimal('pinch_start_y2', { precision: 10, scale: 2 }),
//   pinchEndX1: decimal('pinch_end_x1', { precision: 10, scale: 2 }),
//   pinchEndX2: decimal('pinch_end_x2', { precision: 10, scale: 2 }),
//   pinchEndY1: decimal('pinch_end_y1', { precision: 10, scale: 2 }),
//   pinchEndY2: decimal('pinch_end_y2', { precision: 10, scale: 2 }),
//   pinchDistance: decimal('pinch_distance', { precision: 10, scale: 2 }),
//   scale: decimal('scale', { precision: 10, scale: 2 }),
//   clientX: decimal('client_x', { precision: 10, scale: 2 }),
//   clientY: decimal('client_y', { precision: 10, scale: 2 }),
// });

// // Android Main Table
// export const androidMainTable = mysqlTable('android_main', {
//   id: serial('id').primaryKey(),
//   ...commonColumns,
//   availableSensors: json('available_sensors'),
//   accelerationX: decimal('acceleration_x', { precision: 10, scale: 2 }),
//   accelerationY: decimal('acceleration_y', { precision: 10, scale: 2 }),
//   accelerationZ: decimal('acceleration_z', { precision: 10, scale: 2 }),
//   rotationalVelocityX: decimal('rotational_velocity_x', {
//     precision: 10,
//     scale: 2,
//   }),
//   rotationalVelocityY: decimal('rotational_velocity_y', {
//     precision: 10,
//     scale: 2,
//   }),
//   rotationalVelocityZ: decimal('rotational_velocity_z', {
//     precision: 10,
//     scale: 2,
//   }),
//   deviceType: varchar('device_type', { length: 255 }),
//   installedApps: json('installed_apps'),
//   systemApps: json('system_apps'),
//   globalIp: varchar('global_ip', { length: 255 }),
//   localIp: varchar('local_ip', { length: 255 }),
//   mockEnabled: boolean('mock_enabled'),
//   rooted: boolean('rooted'),
//   imei: varchar('imei', { length: 255 }),
//   mcc: varchar('mcc', { length: 255 }),
//   mnc: varchar('mnc', { length: 255 }),
//   simCountry: varchar('sim_country', { length: 255 }),
//   spn: varchar('spn', { length: 255 }),
//   uuid: varchar('uuid', { length: 255 }),
//   applicationName: varchar('application_name', { length: 255 }),
//   versionCode: varchar('version_code', { length: 255 }),
//   versionName: varchar('version_name', { length: 255 }),
//   ipAddress: varchar('ip_address', { length: 255 }),
//   linkSpeed: decimal('link_speed', { precision: 10, scale: 2 }),
//   ssid: varchar('ssid', { length: 255 }),
//   deviceFingerprint: varchar('device_fingerprint', { length: 255 }),
//   deviceHardware: varchar('device_hardware', { length: 255 }),
//   deviceHardwareValue: varchar('device_hardware_value', { length: 255 }),
//   deviceManufacturer: varchar('device_manufacturer', { length: 255 }),
//   deviceManufacturerName: varchar('device_manufacturer_name', { length: 255 }),
//   deviceModelValue: varchar('device_model_value', { length: 255 }),
//   deviceProductValue: varchar('device_product_value', { length: 255 }),
//   wifiHistory: json('wifi_history'),
//   osVersion: varchar('os_version', { length: 255 }),
//   totalram: decimal('totalram', { precision: 10, scale: 2 }),
//   cores: decimal('cores', { precision: 10, scale: 2 }),
//   oslanguage: varchar('oslanguage', { length: 255 }),
//   defaultTimeZone: varchar('default_time_zone', { length: 255 }),
//   availableLanguages: json('available_languages'),
//   bluetoothPairedDevices: json('bluetooth_paired_devices'),
//   wifiMacAddress: varchar('wifi_mac_address', { length: 255 }),
//   availableKeyboards: json('available_keyboards'),
//   currentKeyboard: varchar('current_keyboard', { length: 255 }),
//   batteryPercentage: decimal('battery_percentage', { precision: 10, scale: 2 }),
//   isCharging: boolean('is_charging'),
//   callStatusText: varchar('call_status_text', { length: 255 }),
//   widthPixel: decimal('width_pixel', { precision: 10, scale: 2 }),
//   heightPixel: decimal('height_pixel', { precision: 10, scale: 2 }),
//   density: decimal('density', { precision: 10, scale: 2 }),
//   densityDPI: decimal('density_dpi', { precision: 10, scale: 2 }),
//   scaledDensity: decimal('scaled_density', { precision: 10, scale: 2 }),
//   XDPI: decimal('xdpi', { precision: 10, scale: 2 }),
//   YDPI: decimal('ydpi', { precision: 10, scale: 2 }),
//   widthInches: decimal('width_inches', { precision: 10, scale: 2 }),
//   heightInches: decimal('height_inches', { precision: 10, scale: 2 }),
//   DPI: decimal('dpi', { precision: 10, scale: 2 }),
//   screenSize: varchar('screen_size', { length: 255 }),
//   lightLevel: decimal('light_level', { precision: 10, scale: 2 }),
//   accuracy: decimal('accuracy', { precision: 10, scale: 2 }),
//   latitude: decimal('latitude', { precision: 10, scale: 6 }),
//   longitude: decimal('longitude', { precision: 10, scale: 6 }),
//   speed: decimal('speed', { precision: 10, scale: 2 }),
//   longPress: varchar('long_press', { length: 255 }),
//   motion: varchar('motion', { length: 255 }),
//   phoneNumberSIM1: varchar('phone_number_sim1', { length: 255 }),
//   phoneNumberSIM2: varchar('phone_number_sim2', { length: 255 }),
//   orientationText: varchar('orientation_text', { length: 255 }),
//   orientationTextAzimuth: decimal('orientation_text_azimuth', {
//     precision: 10,
//     scale: 2,
//   }),
//   orientationTextPitch: decimal('orientation_text_pitch', {
//     precision: 10,
//     scale: 2,
//   }),
//   orientationTextRoll: decimal('orientation_text_roll', {
//     precision: 10,
//     scale: 2,
//   }),
//   timeSpentonScreen: decimal('time_spenton_screen', {
//     precision: 10,
//     scale: 2,
//   }),
//   otpAttempt: decimal('otp_attempt', { precision: 10, scale: 2 }),
//   currentAppDetails: varchar('current_app_details', { length: 255 }),
//   ringerMode: varchar('ringer_mode', { length: 255 }),
//   mediaVolume: decimal('media_volume', { precision: 10, scale: 2 }),
//   tlsVersion: varchar('tls_version', { length: 255 }),
//   certificateAuthority: varchar('certificate_authority', { length: 255 }),
//   expiryDate: varchar('expiry_date', { length: 255 }),
//   subject: varchar('subject', { length: 255 }),
//   keyLength: decimal('key_length', { precision: 10, scale: 2 }),
//   encryptAlgo: varchar('encrypt_algo', { length: 255 }),
//   perfectForwardSecrecy: boolean('perfect_forward_secrecy'),
//   tapEvent: varchar('tap_event', { length: 255 }),
//   macAddress: varchar('mac_address', { length: 255 }),
//   pinchEffect: varchar('pinch_effect', { length: 255 }),
//   specicalCharacter: varchar('specical_character', { length: 255 }),
//   numericCharacter: varchar('numeric_character', { length: 255 }),
//   swipe: varchar('swipe', { length: 255 }),
//   deleteAction: varchar('delete_action', { length: 255 }),
//   formControl: json('form_control'),
//   remoteDetection: varchar('remote_detection', { length: 255 }),
//   botDetection: varchar('bot_detection', { length: 255 }),
//   trips: json('trips'),
//   insights: json('insights'),
//   places: json('places'),
//   cities: json('cities'),
//   world: json('world'),
// });

// // Wi-Fi Interface Table
// export const wifiInterfaceTable = mysqlTable('wifi_interface', {
//   id: serial('id').primaryKey(),
//   ...commonColumns,
//   wifiInterface: varchar('wifi_interface', { length: 255 }),
//   wifiHardwareAddress: varchar('wifi_hardware_address', { length: 255 }),
// });
