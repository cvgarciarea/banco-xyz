import { formatDate } from "@/utils/formatDate";
import { DateRangePicker, Host, type DateRangeSelection } from "@expo/ui/jetpack-compose";
import Icon from "@react-native-vector-icons/material-design-icons";
import { useCallback, useState } from "react";
import { Dimensions, Modal, Pressable, Text, View } from "react-native";
import RangeSlider from "react-native-fast-range-slider";
import { styles } from "./FiltersModal.styles";
import type { FiltersModalProps } from "./FiltersModal.types";
import ModalFooter from "./ModalFooter";
import ModalHeader from "./ModalHeader";

const MIN = 0;
const MAX = 9999;

const FiltersModal = ({ visible, onDismiss, onSubmit }: FiltersModalProps) => {
  const [low, setLow] = useState<number | null>(null);
  const [high, setHigh] = useState<number | null>(null);
  const [dateRange, setDateRange] = useState<DateRangeSelection>({
    start: null,
    end: null,
  });

  const [valueRangeDisplayValue, setValueRangeDisplayValue] = useState("Sin filtrar");
  const [dateRangeDisplayValue, setDateRangeDisplayValue] = useState("Sin filtrar");

  const onValueRangeChange = useCallback(([newLow, newHigh]: [number, number]) => {
    const lowToSet = newLow === MIN ? null : newLow;
    const highToSet = newHigh === MAX ? null : newHigh;

    setLow(lowToSet);
    setHigh(highToSet);

    if (lowToSet === null && highToSet === null) {
      setValueRangeDisplayValue("Sin filtrar");
    } else if (lowToSet === null) {
      setValueRangeDisplayValue(`hasta ${highToSet}`);
    } else if (highToSet === null) {
      setValueRangeDisplayValue(`desde ${lowToSet}`);
    } else {
      setValueRangeDisplayValue(`de ${lowToSet} hasta ${highToSet}`);
    }
  }, []);

  const onDateRangeChange = useCallback((newDateRange: DateRangeSelection) => {
    setDateRange(newDateRange);

    if (newDateRange.start === null && newDateRange.end === null) {
      setDateRangeDisplayValue("Sin filtrar");
    } else if (newDateRange.start === null) {
      setDateRangeDisplayValue(`hasta ${formatDate(newDateRange.end!)}`);
    } else if (newDateRange.end === null) {
      setDateRangeDisplayValue(`desde ${formatDate(newDateRange.start)}`);
    } else {
      setDateRangeDisplayValue(`desde ${formatDate(newDateRange.start)} hasta ${formatDate(newDateRange.end)}`);
    }
  }, []);

  const handleSubmit = useCallback(() => {
    onSubmit?.({
      valueRangeLow: low,
      valueRangeHigh: high,
      dateRangeStart: dateRange.start,
      dateRangeEnd: dateRange.end,
    });
  }, [low, high, dateRange]);

  return (
    <Modal visible={visible} onDismiss={onDismiss} transparent>
      <View style={styles.overlay}>
        <View style={styles.contentWrapper}>
          <ModalHeader title="Filters" onClose={onDismiss} />

          <Text style={styles.label}>Rango de valor: {valueRangeDisplayValue}</Text>
          <RangeSlider
            initialMinValue={MIN}
            initialMaxValue={MAX}
            min={MIN}
            max={MAX}
            step={1}
            width={Dimensions.get("window").width * 0.75}
            thumbSize={28}
            trackHeight={2.5}
            selectedTrackStyle={styles.selectedTrack}
            unselectedTrackStyle={styles.unselectedTrack}
            thumbStyle={styles.thumb}
            allowOverlap={false}
            minimumDistance={10}
            onValuesChangeFinish={onValueRangeChange}
            leftThumbAccessibilityLabel="Valor mínimo"
            rightThumbAccessibilityLabel="Valor máximo"
          />

          <View style={styles.labelWrapper}>
            <Text style={styles.label}>Rango de fechas: {dateRangeDisplayValue}</Text>
            {(dateRange.start || dateRange.end) && (
              <Pressable
                style={styles.cleanButton}
                onPress={() => {
                  setDateRange({ start: null, end: null });
                }}
              >
                <Icon name="close" size={16} />
              </Pressable>
            )}
          </View>

          <Host style={styles.dateRangeHost}>
            <DateRangePicker
              showHeadline={false}
              showTitle={false}
              showVariantToggle={false}
              initialStartDate={dateRange.start?.toISOString()}
              initialEndDate={dateRange.end?.toISOString()}
              onDateRangeSelected={onDateRangeChange}
            />
          </Host>

          <ModalFooter onCancel={onDismiss} onOk={handleSubmit} />
        </View>
      </View>
    </Modal>
  );
};

export default FiltersModal;
