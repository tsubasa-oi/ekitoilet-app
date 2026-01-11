'use client';

import { useState, useEffect, useCallback } from 'react';

export type GeolocationStatus = 'idle' | 'pending' | 'granted' | 'denied' | 'error';

export type GeolocationState = {
  status: GeolocationStatus;
  coordinates: { lat: number; lon: number } | null;
  error: string | null;
};

export type UseGeolocationOptions = PositionOptions & {
  autoRequest?: boolean;
};

export function useGeolocation(options?: UseGeolocationOptions) {
  const { autoRequest = true, ...positionOptions } = options ?? {};

  const [state, setState] = useState<GeolocationState>({
    status: autoRequest ? 'pending' : 'idle',
    coordinates: null,
    error: null,
  });

  const requestLocation = useCallback(() => {
    if (!navigator.geolocation) {
      setState({
        status: 'error',
        coordinates: null,
        error: 'Geolocation is not supported',
      });
      return Promise.resolve(false);
    }

    setState((prev) => ({ ...prev, status: 'pending', error: null }));

    return new Promise<boolean>((resolve) => {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setState({
            status: 'granted',
            coordinates: {
              lat: position.coords.latitude,
              lon: position.coords.longitude,
            },
            error: null,
          });
          resolve(true);
        },
        (error) => {
          let status: GeolocationStatus = 'error';
          let errorMessage = error.message;

          switch (error.code) {
            case error.PERMISSION_DENIED:
              status = 'denied';
              errorMessage = '位置情報の取得が拒否されました';
              break;
            case error.POSITION_UNAVAILABLE:
              errorMessage = '位置情報を取得できません';
              break;
            case error.TIMEOUT:
              errorMessage = '位置情報の取得がタイムアウトしました';
              break;
          }

          setState({
            status,
            coordinates: null,
            error: errorMessage,
          });
          resolve(false);
        },
        {
          enableHighAccuracy: true,
          timeout: 10000,
          maximumAge: 60000,
          ...positionOptions,
        }
      );
    });
  }, [positionOptions]);

  useEffect(() => {
    if (autoRequest) {
      requestLocation();
    }
  }, [autoRequest, requestLocation]);

  return {
    ...state,
    retry: requestLocation,
    requestPermission: requestLocation,
  };
}
