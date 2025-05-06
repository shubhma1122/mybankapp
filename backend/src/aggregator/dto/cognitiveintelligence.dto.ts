export interface CognitiveIntelligenceDTO {
  pinch_zoom_scale_min: number;
  pinch_zoom_scale_max: number;
  touch_point_within_screenX: number; // 0 <= clientX <= screenWidth
  touch_point_within_screenY: number; // 0 <= clientY <= screenHeight
  sudden_scale_spike: boolean; // scale > avg scale for unique session ID
  high_touch_velocity_X: number; // ΔclientX / totalEvents
  high_touch_velocity_Y: number; // ΔclientY / totalEvents
  correlation_clientX: boolean; // ΔclientX1 ≈ -ΔclientX2
  correlation_clientY: boolean; // ΔclientY1 ≈ -ΔclientY2
}
