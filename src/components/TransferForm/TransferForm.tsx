import { transfer } from "@/api/transfer";
import { useAuth } from "@/contexts/Auth";
import type { GetBalanceSuccessResponse } from "@/typedefs/balance";
import { KNOWN_CURRENCIES } from "@/utils/currency";
import { backendDate, formatDate } from "@/utils/formatDate";
import { queryClient } from "@/utils/queryClient";
import { balanceKeyFactory, transfersKeyFactory } from "@/utils/queryKeyFactory";
import DateTimePicker from "@expo/ui/community/datetime-picker";
import SegmentedControl from "@expo/ui/community/segmented-control";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { ActivityIndicator, Alert, Pressable, ScrollView, Switch, Text, TextInput, View } from "react-native";
import { z } from "zod";
import { schema } from "./TransferForm.constants";
import { styles } from "./TransferForm.styles";

type FormValues = z.infer<typeof schema>;

const TransferForm = () => {
  const { user, token } = useAuth();

  const [beError, setBEError] = useState<string | null>(null);
  const [datePickerVisible, setDatePickerVisible] = useState(false);

  const {
    control,
    handleSubmit,
    setError,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      value: 0,
      currency: "UYU",
      document: "",
      instantly: true,
      date: undefined,
    },
  });

  const instantly = watch("instantly");

  const onGoBack = () => {};

  const {
    mutate: mutateTransfer,
    isPending,
    isError,
  } = useMutation({
    mutationFn: (values: FormValues) =>
      transfer({
        token: token!,
        value: values.value,
        currency: values.currency,
        recipientDocument: values.document,
        transferDate: values.instantly ? null : backendDate(values.date!),
      }),
    onSuccess: async response => {
      if ("message" in response) {
        setBEError(response.message);
        return;
      }

      if (response.status === "error") {
        setBEError("Algo salió mal, intente más tarde");
        return;
      }

      await Promise.all([
        queryClient.invalidateQueries({ queryKey: balanceKeyFactory.all() }),
        queryClient.invalidateQueries({ queryKey: transfersKeyFactory.all() }),
      ]);

      Alert.alert(
        "Transferencia realizada",
        "La transferencia fue realizada con éxito",
        [{ text: "Okay", onPress: onGoBack }],
        {
          onDismiss: onGoBack,
        },
      );
    },
    onError: error => {
      console.log("error", error);
    },
  });

  const isLoading = isPending || isSubmitting;

  const onSubmit = (data: FormValues) => {
    const queryKey = balanceKeyFactory.byUser(user?.id);
    const currentBalance = queryClient.getQueryData<GetBalanceSuccessResponse>(queryKey);
    let hasErrors = false;

    if (currentBalance && data.value > currentBalance?.accountBalance) {
      setError("value", { message: "You don't have enough money" });
      hasErrors = true;
    }

    if (hasErrors) {
      return;
    }

    setBEError(null);
    mutateTransfer(data);
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {/* monto: number */}
      <Text style={styles.label}>Monto</Text>
      <Controller
        control={control}
        name="value"
        render={({ field: { onChange, value } }) => (
          <TextInput
            style={styles.input}
            keyboardType="numeric"
            value={value ? String(value) : ""}
            placeholder="0"
            onChangeText={text => {
              setBEError(null);
              onChange(Number(text) || 0);
            }}
          />
        )}
      />
      {errors.value && <Text style={styles.error}>{errors.value.message}</Text>}

      {/* moneda: enum */}
      <Text style={styles.label}>Moneda</Text>
      <Controller
        control={control}
        name="currency"
        render={({ field: { onChange, value } }) => (
          <SegmentedControl
            values={KNOWN_CURRENCIES}
            selectedIndex={KNOWN_CURRENCIES.indexOf(value)}
            onChange={event => {
              setBEError(null);
              onChange(KNOWN_CURRENCIES[event.nativeEvent.selectedSegmentIndex]);
            }}
          />
        )}
      />

      {/* documento: string */}
      <Text style={styles.label}>Documento</Text>
      <Controller
        control={control}
        name="document"
        render={({ field: { onChange, value } }) => (
          <TextInput
            style={styles.input}
            value={value}
            placeholder="Persona que recibe"
            onChangeText={text => {
              setBEError(null);
              onChange(text);
            }}
          />
        )}
      />
      {errors.document && <Text style={styles.error}>{errors.document.message}</Text>}

      {/* instantanea: switch */}
      <View style={styles.switchRow}>
        <Text style={styles.label}>Transferencia instantánea</Text>
        <Controller
          control={control}
          name="instantly"
          render={({ field: { onChange, value } }) => (
            <Switch
              value={value}
              testID="instant-switch"
              onValueChange={value => {
                setBEError(null);
                onChange(value);
              }}
            />
          )}
        />
      </View>

      {/* fecha: solo visible si instantly = false y en ese caso es requerido */}
      {!instantly && (
        <>
          <Text style={styles.label}>Fecha</Text>
          <Controller
            control={control}
            name="date"
            render={({ field: { onChange, value } }) => (
              <>
                <Pressable style={[styles.button, styles.dateButton]} onPress={() => setDatePickerVisible(true)}>
                  <Text>{value ? formatDate(value) : "Seleccionar fecha"}</Text>
                </Pressable>
                {datePickerVisible && (
                  <DateTimePicker
                    mode="date"
                    value={value ?? new Date()}
                    onValueChange={(_, selected) => {
                      setBEError(null);
                      setDatePickerVisible(false);
                      onChange(selected);
                    }}
                  />
                )}
              </>
            )}
          />
          {errors.date && <Text style={styles.error}>{errors.date.message}</Text>}
        </>
      )}

      <View style={{ flex: 1 }} />

      {isError || (beError && <Text style={styles.error}>{beError ?? "Algo salió mal"}</Text>)}

      <Pressable
        disabled={isLoading}
        style={[styles.button, styles.submitButton, isLoading && styles.buttonDisabled]}
        // @ts-expect-error the param onPress type don't match with the response of handleSubmit but it must be passed like this
        onPress={handleSubmit(onSubmit)}
      >
        <Text style={styles.buttonText}>Transferir</Text>
        {isPending && <ActivityIndicator color="white" />}
      </Pressable>
    </ScrollView>
  );
};

export default TransferForm;
