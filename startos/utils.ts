/** Port tangd listens on inside the container, and the LAN port we ask StartOS for. */
export const tangPort = 7500

/** Mountpoint of the `main` volume. Keys live in `<mountpoint>/keys`. */
export const dataMountpoint = '/data'

/** Host and interface id of the key-server endpoint. */
export const tangHostId = 'tang'
export const tangInterfaceId = 'tang'
