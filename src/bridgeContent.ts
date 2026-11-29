export const remotes = [
  {
    id: 'basic',
    label: 'Basic',
    detail: 'Power and volume',
    summary: 'BasicRemote toggles power and adjusts volume through the Device API.',
    className: 'BasicRemote',
  },
  {
    id: 'advanced',
    label: 'Advanced',
    detail: 'Adds mute via setVolume(0)',
    summary: 'AdvancedRemote adds mute by calling setVolume(0)—devices stay unchanged.',
    className: 'AdvancedRemote',
  },
] as const

export const devices = [
  {
    id: 'tv',
    label: 'TV',
    detail: 'Screen and speakers',
    summary: 'Tv implements enable, disable, and volume on the shared Device interface.',
    className: 'Tv',
  },
  {
    id: 'radio',
    label: 'Radio',
    detail: 'Tuner and speakers',
    summary: 'Radio implements the same Device API with its own on/off and volume state.',
    className: 'Radio',
  },
] as const

export type RemoteId = (typeof remotes)[number]['id']
export type DeviceId = (typeof devices)[number]['id']

export type DeviceState = {
  enabled: boolean
  volume: number
}

export const defaultRemote: RemoteId = 'basic'
export const defaultDevice: DeviceId = 'tv'
export const defaultVolume = 30

export function initialDeviceState(): DeviceState {
  return { enabled: false, volume: defaultVolume }
}

export function remoteMeta(id: RemoteId) {
  return remotes.find(item => item.id === id)!
}

export function deviceMeta(id: DeviceId) {
  return devices.find(item => item.id === id)!
}

export function pairingConstruction(remote: RemoteId, device: DeviceId): string {
  const remoteClass = remoteMeta(remote).className
  const deviceClass = deviceMeta(device).className
  return `new ${remoteClass}(new ${deviceClass}())`
}

export function muteUsesVolumeZero(remote: RemoteId): boolean {
  return remote === 'advanced'
}

export const participants = [
  ['Remote', 'RemoteControl', 'Abstraction that holds a Device and delegates power and volume.'],
  ['Concrete remotes', 'BasicRemote, AdvancedRemote', 'Remote variants; Advanced adds mute via setVolume(0).'],
  ['Device', 'Device', 'Shared implementor API: enable, disable, getVolume, setVolume.'],
  ['Concrete devices', 'Tv, Radio', 'Device-specific state behind the same interface.'],
  ['Client', 'BridgeDemo', 'Pairs a remote with a device and operates the controls.'],
] as const

export function javaSource(remote: RemoteId, device: DeviceId): string {
  const remoteClass = remoteMeta(remote).className
  const deviceClass = deviceMeta(device).className
  const clientOps = remote === 'advanced'
    ? [
      '        remote.togglePower();',
      '        remote.volumeUp();',
      '        remote.mute();',
      '        System.out.println(device.getVolume()); // 0',
    ]
    : [
      '        remote.togglePower();',
      '        remote.volumeUp();',
      '        System.out.println(device.isEnabled());',
      '        System.out.println(device.getVolume());',
    ]

  return `interface Device {
    boolean isEnabled();
    void enable();
    void disable();
    int getVolume();
    void setVolume(int percent);
}

class Tv implements Device {
    private boolean on = false;
    private int volume = ${defaultVolume};

    public boolean isEnabled() { return on; }
    public void enable() { on = true; }
    public void disable() { on = false; }
    public int getVolume() { return volume; }
    public void setVolume(int percent) { volume = percent; }
}

class Radio implements Device {
    private boolean on = false;
    private int volume = ${defaultVolume};

    public boolean isEnabled() { return on; }
    public void enable() { on = true; }
    public void disable() { on = false; }
    public int getVolume() { return volume; }
    public void setVolume(int percent) { volume = percent; }
}

class RemoteControl {
    protected final Device device;

    RemoteControl(Device device) {
        this.device = device;
    }

    void togglePower() {
        if (device.isEnabled()) device.disable();
        else device.enable();
    }

    void volumeUp() {
        device.setVolume(Math.min(100, device.getVolume() + 10));
    }

    void volumeDown() {
        device.setVolume(Math.max(0, device.getVolume() - 10));
    }
}

class BasicRemote extends RemoteControl {
    BasicRemote(Device device) { super(device); }
}

class AdvancedRemote extends RemoteControl {
    AdvancedRemote(Device device) { super(device); }

    void mute() {
        device.setVolume(0); // reuse existing Device API
    }
}

public class BridgeDemo {
    public static void main(String[] args) {
        Device device = new ${deviceClass}();
        ${remoteClass} remote = new ${remoteClass}(device);
${clientOps.join('\n')}
    }
}`
}
