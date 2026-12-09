import React, {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
} from 'react';
import {
  Animated,
  GestureResponderEvent,
  LayoutChangeEvent,
  PanResponder,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { Layers, Leaf, MapPin, Minus, Package, Plus, Utensils } from 'lucide-react-native';
import { colors, radius, shadows, spacing } from '../../../theme';
import { FoodCategory } from '../../../shared/types';
import { RescueBatchItem, formatUnitLabel } from '../store/mapRescueStore';

export interface InteractiveRescueMapRef {
  recenter: () => void;
  zoomIn: () => void;
  zoomOut: () => void;
  focusPoint: (xPct: number, yPct: number) => void;
}

interface InteractiveRescueMapProps {
  batches: RescueBatchItem[];
  selectedBatchId?: string;
  onSelectBatch?: (batch: RescueBatchItem) => void;
  onSelectCluster?: () => void;
  showClusterBadge?: boolean;
  clusterCount?: number;
  pinMode?: boolean;
  pinCoords?: { xPct: number; yPct: number };
  onMovePin?: (xPct: number, yPct: number) => void;
  emptyRadiusMode?: boolean;
  radiusKm?: number;
  routeMode?: boolean;
  showZoomControls?: boolean;
}

const CATEGORY_COLORS: Record<FoodCategory, string> = {
  produce: '#10B981',
  cooked_meal: '#EF4444',
  dry_goods: '#92400E',
  fresh_raw: '#0284C7',
};

function CategoryIcon({ category }: { category: FoodCategory }) {
  if (category === 'produce') return <Leaf size={12} color="#FFFFFF" />;
  if (category === 'cooked_meal') return <Utensils size={12} color="#FFFFFF" />;
  return <Package size={12} color="#FFFFFF" />;
}

export const InteractiveRescueMap = forwardRef<
  InteractiveRescueMapRef,
  InteractiveRescueMapProps
>(function InteractiveRescueMap(
  {
    batches,
    selectedBatchId,
    onSelectBatch,
    onSelectCluster,
    showClusterBadge = true,
    clusterCount = 5,
    pinMode = false,
    onMovePin,
    emptyRadiusMode = false,
    radiusKm = 3,
    routeMode = false,
    showZoomControls = true,
  },
  ref
) {
  const [size, setSize] = useState({ width: 390, height: 480 });
  const [zoomLevel, setZoomLevel] = useState(1);

  // Pan & Zoom Animated Values
  const pan = useRef(new Animated.ValueXY({ x: 0, y: 0 })).current;
  const scale = useRef(new Animated.Value(1)).current;
  const panOffset = useRef({ x: 0, y: 0 });
  const scaleRef = useRef(1);
  const pulseAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 1800,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 0,
          duration: 0,
          useNativeDriver: true,
        }),
      ])
    );
    loop.start();
    return () => loop.stop();
  }, [pulseAnim]);

  const clampPan = (x: number, y: number, currentScale: number) => {
    const maxOffsetX = size.width * 0.45 * currentScale;
    const maxOffsetY = size.height * 0.45 * currentScale;
    return {
      x: Math.max(-maxOffsetX, Math.min(maxOffsetX, x)),
      y: Math.max(-maxOffsetY, Math.min(maxOffsetY, y)),
    };
  };

  const animateTo = (x: number, y: number, targetScale?: number) => {
    const nextScale = targetScale ?? scaleRef.current;
    const clamped = clampPan(x, y, nextScale);
    panOffset.current = clamped;
    scaleRef.current = nextScale;
    setZoomLevel(nextScale);

    Animated.parallel([
      Animated.spring(pan, {
        toValue: clamped,
        useNativeDriver: true,
        friction: 7,
        tension: 65,
      }),
      Animated.spring(scale, {
        toValue: nextScale,
        useNativeDriver: true,
        friction: 7,
        tension: 65,
      }),
    ]).start();
  };

  useImperativeHandle(ref, () => ({
    recenter: () => animateTo(0, 0, 1),
    zoomIn: () => {
      const next = Math.min(2.2, Number((scaleRef.current + 0.25).toFixed(2)));
      animateTo(panOffset.current.x, panOffset.current.y, next);
    },
    zoomOut: () => {
      const next = Math.max(0.75, Number((scaleRef.current - 0.25).toFixed(2)));
      animateTo(panOffset.current.x, panOffset.current.y, next);
    },
    focusPoint: (xPct: number, yPct: number) => {
      const dx = ((50 - xPct) / 100) * size.width;
      const dy = ((50 - yPct) / 100) * size.height;
      animateTo(dx, dy, Math.max(1.15, scaleRef.current));
    },
  }));

  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => false,
      onMoveShouldSetPanResponder: (_, gesture) =>
        Math.abs(gesture.dx) > 4 || Math.abs(gesture.dy) > 4,
      onPanResponderGrant: () => {
        pan.setOffset(panOffset.current);
        pan.setValue({ x: 0, y: 0 });
      },
      onPanResponderMove: Animated.event([null, { dx: pan.x, dy: pan.y }], {
        useNativeDriver: false,
      }),
      onPanResponderRelease: (_, gesture) => {
        pan.flattenOffset();
        const rawX = panOffset.current.x + gesture.dx;
        const rawY = panOffset.current.y + gesture.dy;
        const clamped = clampPan(rawX, rawY, scaleRef.current);
        panOffset.current = clamped;

        Animated.spring(pan, {
          toValue: clamped,
          useNativeDriver: true,
          friction: 7,
          tension: 70,
        }).start();

        if (pinMode && onMovePin) {
          const xPct = Math.max(
            12,
            Math.min(88, Math.round(50 - (clamped.x / size.width) * 50))
          );
          const yPct = Math.max(
            18,
            Math.min(82, Math.round(48 - (clamped.y / size.height) * 50))
          );
          onMovePin(xPct, yPct);
        }
      },
    })
  ).current;

  const handleLayout = (e: LayoutChangeEvent) => {
    const { width, height } = e.nativeEvent.layout;
    if (width > 0 && height > 0) setSize({ width, height });
  };

  const handleTap = (e: GestureResponderEvent) => {
    if (!pinMode || !onMovePin) return;
    const ne = e.nativeEvent as unknown as {
      locationX?: number;
      locationY?: number;
      offsetX?: number;
      offsetY?: number;
    };
    const rawX =
      typeof ne.locationX === 'number' && !Number.isNaN(ne.locationX)
        ? ne.locationX
        : typeof ne.offsetX === 'number' && !Number.isNaN(ne.offsetX)
          ? ne.offsetX
          : size.width * 0.5;
    const rawY =
      typeof ne.locationY === 'number' && !Number.isNaN(ne.locationY)
        ? ne.locationY
        : typeof ne.offsetY === 'number' && !Number.isNaN(ne.offsetY)
          ? ne.offsetY
          : size.height * 0.48;

    const dx = size.width * 0.5 - rawX;
    const dy = size.height * 0.48 - rawY;
    animateTo(panOffset.current.x + dx * 0.45, panOffset.current.y + dy * 0.45);

    const xPct = Math.max(12, Math.min(88, Math.round((rawX / size.width) * 100)));
    const yPct = Math.max(18, Math.min(82, Math.round((rawY / size.height) * 100)));
    onMovePin(xPct, yPct);
  };

  const pulseScale = pulseAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0.8, 2.2],
  });
  const pulseOpacity = pulseAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0.45, 0],
  });

  return (
    <View
      style={[styles.canvas, Platform.OS === 'web' && ({ cursor: 'grab' } as never)]}
      onLayout={handleLayout}
      {...panResponder.panHandlers}
    >
      {/* Interactive Pan/Zoom Map World */}
      <Animated.View
        style={[
          styles.mapWorld,
          {
            transform: [
              { translateX: pan.x },
              { translateY: pan.y },
              { scale },
            ],
          },
        ]}
      >
        <Pressable style={StyleSheet.absoluteFill} onPress={handleTap}>
          {/* Soft ambient map tints matching Stitch 03.01 */}
          <View style={styles.mintTint} />
          <View style={styles.blueTint} />

          {/* Urban City Blocks */}
          <View style={[styles.block, { top: '4%', left: '26%', width: '24%', height: '14%' }]} />
          <View style={[styles.block, { top: '24%', left: '26%', width: '24%', height: '16%' }]} />
          <View style={[styles.block, { top: '48%', left: '26%', width: '24%', height: '18%' }]} />
          <View style={[styles.block, { top: '24%', left: '56%', width: '20%', height: '16%' }]} />
          <View style={[styles.block, { top: '48%', left: '56%', width: '20%', height: '18%' }]} />
          <View style={[styles.block, { top: '72%', left: '26%', width: '24%', height: '16%' }]} />
          <View style={[styles.block, { top: '72%', left: '56%', width: '22%', height: '16%' }]} />

          {/* Green Parks */}
          <View style={styles.parkA}>
            <View style={styles.parkInner} />
          </View>
          <View style={styles.parkB} />

          {/* Saigon River / Canal */}
          <View style={styles.canal} />

          {/* Major & Secondary Streets */}
          <View style={[styles.roadH, { top: '20%', height: 13 }]} />
          <View style={[styles.roadH, { top: '44%', height: 15 }]} />
          <View style={[styles.roadH, { top: '70%', height: 11 }]} />
          <View style={[styles.roadV, { left: '23%', width: 13 }]} />
          <View style={[styles.roadV, { left: '53%', width: 15 }]} />
          <View style={[styles.roadV, { left: '80%', width: 11 }]} />
          <View style={styles.diagonalRoad} />

          {/* Street & Landmark Labels */}
          <View style={[styles.streetTag, { top: '18.5%', left: '32%' }]}>
            <Text style={styles.streetTagText}>Nguyễn Thị Minh Khai</Text>
          </View>
          <View style={[styles.streetTag, { top: '42.5%', left: '55%' }]}>
            <Text style={styles.streetTagText}>Cách Mạng Tháng 8</Text>
          </View>
          <Text style={[styles.landmark, { top: '12%', left: '8%' }]}>🌳 CV Tao Đàn</Text>
          <Text style={[styles.landmark, { top: '14%', left: '59%' }]}>📍 Hồ Con Rùa</Text>
          <Text style={[styles.landmark, { top: '63%', left: '57%' }]}>🏛️ Chợ Bến Thành</Text>
          <Text style={[styles.landmark, { top: '78%', left: '10%' }]}>Quận 1 • TP.HCM</Text>

          {/* Route Polyline in Turn-by-Turn Mode */}
          {routeMode && (
            <View pointerEvents="none" style={styles.routeLayer}>
              <View style={styles.routeSeg1} />
              <View style={styles.routeSeg2} />
            </View>
          )}

          {/* Radius Ring */}
          {!routeMode && (
            <View
              pointerEvents="none"
              style={[styles.radiusRing, emptyRadiusMode && styles.radiusRingEmpty]}
            />
          )}

          {/* User Location Blue Dot with Animated Radar Pulse */}
          {!pinMode && (
            <View style={[styles.userDotWrap, { left: '34%', top: '45%' }]}>
              <Animated.View
                style={[
                  styles.userPulse,
                  { transform: [{ scale: pulseScale }], opacity: pulseOpacity },
                ]}
              />
              <View style={styles.userHalo} />
              <View style={styles.userDot} />
              <View style={styles.userLabelPill}>
                <View style={styles.userLabelDot} />
                <Text style={styles.userLabelText}>
                  Bạn đang ở đây ({radiusKm >= 50 ? 'TP.HCM' : 'Q.1'})
                </Text>
              </View>
            </View>
          )}

          {/* Cluster Marker (03.01 / 03.19) */}
          {!pinMode && !emptyRadiusMode && showClusterBadge && batches.length > 0 && (
            <Pressable
              onPress={onSelectCluster}
              style={[styles.clusterWrap, { right: '13%', top: '22%' }]}
            >
              <View style={styles.clusterPill}>
                <View style={styles.clusterIconBox}>
                  <Layers size={13} color="#FFFFFF" />
                </View>
                <Text style={styles.clusterText}>
                  {clusterCount} mẻ gần{'\n'}bạn
                </Text>
              </View>
              <View style={styles.clusterTail} />
            </Pressable>
          )}

          {/* Food Batch Markers */}
          {!pinMode &&
            !emptyRadiusMode &&
            batches.slice(0, 6).map((batch) => {
              const isSelected = batch.id === selectedBatchId;
              const catColor = CATEGORY_COLORS[batch.category];
              const isUrgentPill = batch.category === 'cooked_meal' && batch.isUrgent24h;

              return (
                <Pressable
                  key={batch.id}
                  onPress={() => {
                    animateTo(
                      ((50 - batch.mapX) / 100) * size.width * 0.5,
                      ((48 - batch.mapY) / 100) * size.height * 0.5
                    );
                    onSelectBatch?.(batch);
                  }}
                  style={[
                    styles.markerWrap,
                    { left: `${batch.mapX}%`, top: `${batch.mapY}%` },
                    isSelected && styles.markerSelectedZ,
                  ]}
                >
                  <View
                    style={[
                      styles.markerPill,
                      isUrgentPill && {
                        backgroundColor: '#EF4444',
                        borderColor: '#DC2626',
                      },
                      isSelected && styles.markerPillSelected,
                    ]}
                  >
                    {!isUrgentPill ? (
                      <View style={[styles.markerIconCircle, { backgroundColor: catColor }]}>
                        <CategoryIcon category={batch.category} />
                      </View>
                    ) : (
                      <Utensils size={12} color="#FFFFFF" />
                    )}
                    <Text
                      style={[styles.markerText, isUrgentPill && { color: '#FFFFFF' }]}
                      numberOfLines={1}
                    >
                      {batch.quantityRemaining} {formatUnitLabel(batch.unit)}
                      {batch.category === 'cooked_meal'
                        ? ' cơm 0đ'
                        : batch.category === 'produce'
                          ? ' rau'
                          : ''}
                    </Text>
                  </View>
                  <View
                    style={[
                      styles.markerTail,
                      isUrgentPill && { backgroundColor: '#EF4444' },
                      isSelected && { backgroundColor: colors.primary },
                    ]}
                  />
                </Pressable>
              );
            })}
        </Pressable>
      </Animated.View>

      {/* Fixed Center Pin in Pin Mode (03.04) — map drags underneath! */}
      {pinMode && (
        <View pointerEvents="none" style={styles.fixedCenterPin}>
          <View style={styles.centerPinPulse} />
          <View style={styles.centerPinBubble}>
            <MapPin size={22} color="#FFFFFF" />
          </View>
          <View style={styles.centerPinShadow} />
          <View style={styles.pinHintPill}>
            <Text style={styles.pinHintText}>Kéo bản đồ để chỉnh tâm</Text>
          </View>
        </View>
      )}

      {/* Zoom Controls (+/-) & Zoom Level Indicator */}
      {showZoomControls && (
        <View style={styles.zoomBox}>
          <Pressable
            onPress={() => {
              const next = Math.min(2.2, Number((scaleRef.current + 0.25).toFixed(2)));
              animateTo(panOffset.current.x, panOffset.current.y, next);
            }}
            style={styles.zoomBtn}
          >
            <Plus size={16} color={colors.textPrimary} />
          </Pressable>
          <View style={styles.zoomDivider} />
          <Text style={styles.zoomText}>{zoomLevel.toFixed(1)}x</Text>
          <View style={styles.zoomDivider} />
          <Pressable
            onPress={() => {
              const next = Math.max(0.75, Number((scaleRef.current - 0.25).toFixed(2)));
              animateTo(panOffset.current.x, panOffset.current.y, next);
            }}
            style={styles.zoomBtn}
          >
            <Minus size={16} color={colors.textPrimary} />
          </Pressable>
        </View>
      )}
    </View>
  );
});

const styles = StyleSheet.create({
  canvas: {
    flex: 1,
    backgroundColor: '#E9EFF0',
    overflow: 'hidden',
    position: 'relative',
  },
  mapWorld: {
    position: 'absolute',
    top: '-25%',
    left: '-25%',
    width: '150%',
    height: '150%',
  },
  mintTint: {
    position: 'absolute',
    top: '25%',
    right: '15%',
    width: 240,
    height: 240,
    borderRadius: 120,
    backgroundColor: 'rgba(167, 243, 208, 0.35)',
  },
  blueTint: {
    position: 'absolute',
    top: '15%',
    left: '12%',
    width: 220,
    height: 220,
    borderRadius: 110,
    backgroundColor: 'rgba(186, 230, 253, 0.42)',
  },
  block: {
    position: 'absolute',
    backgroundColor: '#DFE7EA',
    borderRadius: 10,
    opacity: 0.78,
  },
  parkA: {
    position: 'absolute',
    top: '7%',
    left: '6%',
    width: '19%',
    height: '20%',
    borderRadius: 28,
    backgroundColor: '#BBF7D0',
    alignItems: 'center',
    justifyContent: 'center',
    opacity: 0.9,
  },
  parkInner: {
    width: '56%',
    height: '56%',
    borderRadius: 99,
    backgroundColor: '#86EFAC',
    opacity: 0.65,
  },
  parkB: {
    position: 'absolute',
    bottom: '14%',
    right: '8%',
    width: '24%',
    height: '18%',
    borderRadius: 24,
    backgroundColor: '#BBF7D0',
    opacity: 0.8,
  },
  canal: {
    position: 'absolute',
    top: '57%',
    left: -40,
    right: -40,
    height: 22,
    backgroundColor: '#BAE6FD',
    transform: [{ rotate: '-6deg' }],
    opacity: 0.8,
  },
  roadH: {
    position: 'absolute',
    left: 0,
    right: 0,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: '#E2E8F0',
  },
  roadV: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    backgroundColor: '#FFFFFF',
    borderLeftWidth: 1,
    borderRightWidth: 1,
    borderColor: '#E2E8F0',
  },
  diagonalRoad: {
    position: 'absolute',
    top: '30%',
    left: -30,
    right: -30,
    height: 9,
    backgroundColor: '#F8FAFC',
    transform: [{ rotate: '14deg' }],
    opacity: 0.8,
  },
  streetTag: {
    position: 'absolute',
    backgroundColor: 'rgba(255,255,255,0.92)',
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: 4,
  },
  streetTagText: {
    fontSize: 9.5,
    fontWeight: '700',
    color: '#64748B',
  },
  landmark: {
    position: 'absolute',
    fontSize: 10.5,
    fontWeight: '700',
    color: '#475569',
  },
  routeLayer: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    zIndex: 6,
  },
  routeSeg1: {
    position: 'absolute',
    left: '34%',
    top: '44%',
    width: '26%',
    height: 6,
    borderRadius: 3,
    backgroundColor: '#0D683B',
  },
  routeSeg2: {
    position: 'absolute',
    left: '58.5%',
    top: '44%',
    width: 6,
    height: '16%',
    borderRadius: 3,
    backgroundColor: '#0D683B',
  },
  radiusRing: {
    position: 'absolute',
    left: '22%',
    top: '24%',
    width: '56%',
    height: '52%',
    borderRadius: 999,
    borderWidth: 1.5,
    borderStyle: 'dashed',
    borderColor: 'rgba(13, 104, 59, 0.32)',
    backgroundColor: 'rgba(13, 104, 59, 0.04)',
  },
  radiusRingEmpty: {
    borderColor: 'rgba(234, 88, 12, 0.4)',
    backgroundColor: 'rgba(234, 88, 12, 0.05)',
  },
  userDotWrap: {
    position: 'absolute',
    alignItems: 'center',
    transform: [{ translateX: -56 }, { translateY: -24 }],
    zIndex: 8,
  },
  userPulse: {
    position: 'absolute',
    top: 0,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(37, 99, 235, 0.3)',
  },
  userHalo: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(37, 99, 235, 0.18)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  userDot: {
    position: 'absolute',
    top: 12,
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: '#2563EB',
    borderWidth: 2.5,
    borderColor: '#FFFFFF',
    ...shadows.card,
  },
  userLabelPill: {
    marginTop: 2,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 9,
    paddingVertical: 3,
    borderRadius: radius.full,
    borderWidth: 1,
    borderColor: '#DBEAFE',
    ...shadows.card,
  },
  userLabelDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#2563EB',
  },
  userLabelText: {
    fontSize: 10.5,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  clusterWrap: {
    position: 'absolute',
    alignItems: 'center',
    zIndex: 12,
  },
  clusterPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: '#0D683B',
    paddingHorizontal: 11,
    paddingVertical: 6,
    borderRadius: radius.full,
    borderWidth: 2,
    borderColor: '#FFFFFF',
    ...shadows.floating,
  },
  clusterIconBox: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  clusterText: {
    fontSize: 10.5,
    fontWeight: '700',
    color: '#FFFFFF',
    lineHeight: 13,
  },
  clusterTail: {
    width: 8,
    height: 8,
    backgroundColor: '#0D683B',
    transform: [{ rotate: '45deg' }],
    marginTop: -4,
  },
  markerWrap: {
    position: 'absolute',
    alignItems: 'center',
    transform: [{ translateX: -36 }, { translateY: -18 }],
    zIndex: 10,
  },
  markerSelectedZ: {
    zIndex: 20,
  },
  markerPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 9,
    paddingVertical: 5,
    borderRadius: radius.full,
    borderWidth: 1.5,
    borderColor: '#E5E7EB',
    ...shadows.card,
  },
  markerPillSelected: {
    borderColor: '#0D683B',
    borderWidth: 2,
    transform: [{ scale: 1.08 }],
  },
  markerIconCircle: {
    width: 20,
    height: 20,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  markerText: {
    fontSize: 11.5,
    fontWeight: '700',
    color: colors.textPrimary,
    maxWidth: 120,
  },
  markerTail: {
    width: 8,
    height: 8,
    backgroundColor: '#FFFFFF',
    transform: [{ rotate: '45deg' }],
    marginTop: -4,
  },
  fixedCenterPin: {
    position: 'absolute',
    left: '50%',
    top: '48%',
    alignItems: 'center',
    transform: [{ translateX: -68 }, { translateY: -46 }],
    zIndex: 25,
  },
  centerPinPulse: {
    position: 'absolute',
    top: -6,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: 'rgba(13, 104, 59, 0.16)',
  },
  centerPinBubble: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#0D683B',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: '#FFFFFF',
    ...shadows.floating,
  },
  centerPinShadow: {
    width: 14,
    height: 6,
    borderRadius: 7,
    backgroundColor: 'rgba(0,0,0,0.22)',
    marginTop: 2,
  },
  pinHintPill: {
    marginTop: 4,
    backgroundColor: '#111827',
    paddingHorizontal: spacing.sm,
    paddingVertical: 4,
    borderRadius: radius.full,
    ...shadows.card,
  },
  pinHintText: {
    fontSize: 10.5,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  zoomBox: {
    position: 'absolute',
    left: spacing.md,
    bottom: spacing.lg,
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    zIndex: 25,
    ...shadows.floating,
  },
  zoomBtn: {
    width: 36,
    height: 34,
    alignItems: 'center',
    justifyContent: 'center',
  },
  zoomDivider: {
    width: '70%',
    height: 1,
    backgroundColor: colors.border,
  },
  zoomText: {
    fontSize: 10,
    fontWeight: '700',
    color: colors.textSecondary,
    paddingVertical: 3,
  },
});
