import { useMemo, useRef, useState } from 'react';
import { PanResponder, Pressable, StyleSheet, Text, View } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { Eraser, RotateCcw } from 'lucide-react-native';

type Point = {
  x: number;
  y: number;
};

type CanvasPadProps = {
  ghostCharacter?: string;
  showGhost?: boolean;
  activeStep?: number;
  totalStrokes?: number;
  onStrokeComplete?: () => void;
};

const canvasWidth = 312;
const canvasHeight = 312;

function pointsToPath(points: Point[]): string {
  if (!points.length) return '';
  return points.map((point, index) => `${index === 0 ? 'M' : 'L'} ${point.x} ${point.y}`).join(' ');
}

export function CanvasPad({
  ghostCharacter = '学',
  showGhost = true,
  activeStep = 1,
  totalStrokes = 8,
  onStrokeComplete,
}: CanvasPadProps) {
  const [strokes, setStrokes] = useState<Point[][]>([]);
  const currentStroke = useRef<Point[]>([]);

  const panResponder = useMemo(
    () =>
      PanResponder.create({
        onStartShouldSetPanResponder: () => true,
        onMoveShouldSetPanResponder: () => true,
        onPanResponderGrant: (event) => {
          currentStroke.current = [{ x: event.nativeEvent.locationX, y: event.nativeEvent.locationY }];
          setStrokes((previous) => [...previous, currentStroke.current]);
        },
        onPanResponderMove: (event) => {
          const point = { x: event.nativeEvent.locationX, y: event.nativeEvent.locationY };
          currentStroke.current = [...currentStroke.current, point];
          setStrokes((previous) => {
            if (!previous.length) return previous;
            return [...previous.slice(0, -1), currentStroke.current];
          });
        },
        onPanResponderRelease: () => {
          if (currentStroke.current.length > 1) onStrokeComplete?.();
          currentStroke.current = [];
        },
        onPanResponderTerminate: () => {
          currentStroke.current = [];
        },
      }),
    [onStrokeComplete],
  );

  return (
    <View style={styles.shell}>
      <View style={styles.canvas} {...panResponder.panHandlers}>
        <View pointerEvents="none" style={styles.grid}>
          <View style={styles.gridLineVertical} />
          <View style={styles.gridLineHorizontal} />
          <View style={styles.gridDiagonalOne} />
          <View style={styles.gridDiagonalTwo} />
        </View>
        {showGhost ? <Text style={styles.ghost}>{ghostCharacter}</Text> : null}
        <Svg pointerEvents="none" width={canvasWidth} height={canvasHeight} style={StyleSheet.absoluteFill}>
          {strokes.map((stroke, index) => (
            <Path
              key={`${index}-${stroke.length}`}
              d={pointsToPath(stroke)}
              stroke="#1B8A80"
              strokeWidth={7}
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            />
          ))}
        </Svg>
        <View pointerEvents="none" style={styles.stepBadge}>
          <Text style={styles.stepText}>{Math.min(strokes.length + 1, totalStrokes)} / {totalStrokes}</Text>
        </View>
        <View pointerEvents="none" style={styles.canvasHint}>
          <Text style={styles.canvasHintText}>{strokes.length ? 'Keep going' : 'Draw the first stroke'}</Text>
        </View>
      </View>
      <View style={styles.canvasFooter}>
        <View>
          <Text style={styles.footerLabel}>Stroke {Math.min(strokes.length + 1, totalStrokes)}</Text>
          <Text style={styles.footerCopy}>{showGhost ? 'Follow the faint guide' : 'Free practice canvas'}</Text>
        </View>
        <Pressable onPress={() => setStrokes([])} style={styles.clearButton} accessibilityLabel="Clear canvas">
          <RotateCcw size={16} color="#1B8A80" strokeWidth={2.4} />
          <Text style={styles.clearText}>Clear</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  shell: {
    alignSelf: 'center',
    width: '100%',
    maxWidth: canvasWidth,
    backgroundColor: '#FFFFFF',
    borderRadius: 28,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#E4E9E5',
  },
  canvas: {
    width: '100%',
    aspectRatio: 1,
    backgroundColor: '#FFFDF9',
    overflow: 'hidden',
  },
  grid: {
    ...StyleSheet.absoluteFill,
    opacity: 0.58,
  },
  gridLineVertical: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: '50%',
    width: 1,
    backgroundColor: '#DCE8E2',
  },
  gridLineHorizontal: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: '50%',
    height: 1,
    backgroundColor: '#DCE8E2',
  },
  gridDiagonalOne: {
    position: 'absolute',
    width: '142%',
    height: 1,
    top: '50%',
    left: '-21%',
    transform: [{ rotate: '45deg' }],
    backgroundColor: '#E6EEE9',
  },
  gridDiagonalTwo: {
    position: 'absolute',
    width: '142%',
    height: 1,
    top: '50%',
    left: '-21%',
    transform: [{ rotate: '-45deg' }],
    backgroundColor: '#E6EEE9',
  },
  ghost: {
    position: 'absolute',
    alignSelf: 'center',
    top: '18%',
    color: '#D7E4DE',
    fontSize: 190,
    lineHeight: 220,
    fontWeight: '400',
  },
  stepBadge: {
    position: 'absolute',
    top: 16,
    right: 16,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.88)',
  },
  stepText: {
    color: '#61756F',
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 0.6,
  },
  canvasHint: {
    position: 'absolute',
    bottom: 14,
    alignSelf: 'center',
    backgroundColor: 'rgba(255,255,255,0.88)',
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 20,
  },
  canvasHintText: {
    color: '#799089',
    fontSize: 12,
    fontWeight: '600',
  },
  canvasFooter: {
    minHeight: 58,
    paddingHorizontal: 16,
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#FFFFFF',
  },
  footerLabel: {
    color: '#162A36',
    fontSize: 13,
    fontWeight: '800',
  },
  footerCopy: {
    marginTop: 2,
    color: '#8A989A',
    fontSize: 11,
  },
  clearButton: {
    flexDirection: 'row',
    gap: 6,
    alignItems: 'center',
    paddingHorizontal: 11,
    paddingVertical: 8,
    borderRadius: 18,
    backgroundColor: '#EAF5F0',
  },
  clearText: {
    color: '#1B8A80',
    fontSize: 12,
    fontWeight: '800',
  },
});
