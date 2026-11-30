import { useEffect, useRef } from 'react';
import { BackHandler, Platform } from 'react-native';

/**
 * Registra um tratador para o botão/gesto "voltar" do sistema Android.
 *
 * O tratador deve retornar `true` quando consumiu o evento (ex.: voltou uma
 * tela) e `false` para deixar o próximo tratador (ou o comportamento padrão
 * do sistema, que é fechar o app) agir.
 *
 * Observação: quando um <Modal> nativo está aberto, o Android entrega o
 * "voltar" ao `onRequestClose` do próprio Modal, e não a estes tratadores.
 */
export function useAndroidBackHandler(handler: () => boolean, enabled: boolean = true) {
  const handlerRef = useRef(handler);

  useEffect(() => {
    handlerRef.current = handler;
  });

  useEffect(() => {
    if (Platform.OS !== 'android' || !enabled) return;

    const subscription = BackHandler.addEventListener('hardwareBackPress', () => handlerRef.current());
    return () => subscription.remove();
  }, [enabled]);
}
