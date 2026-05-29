import { Config } from "@remotion/cli/config";
import { enableTailwind } from '@remotion/tailwind-v4';

Config.setVideoImageFormat("png");
Config.setOverwriteOutput(true);
Config.setCodec("h264");
Config.setPixelFormat("yuv420p");
Config.setEveryNthFrame(1);
Config.setConcurrency(4);

// Ultra High Quality Settings
// Note: setChromiumOptions is for some versions, but CLI flags are more reliable.
// We'll use the CLI for CRF and other flags.

Config.overrideWebpackConfig((currentConfiguration) => {
    const tailwindConfig = enableTailwind(currentConfiguration);
    return {
        ...tailwindConfig,
        output: {
            ...tailwindConfig.output,
            hashFunction: "xxhash64",
        },
    };
});
