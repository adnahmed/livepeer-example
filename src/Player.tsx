import { PauseIcon, PlayIcon } from "@livepeer/react/assets";
import { getSrc } from "@livepeer/react/external";
import * as Player from "@livepeer/react/player";
// import { vodSource } from "./source";
export const vodSource =
	"https://vod-cdn.lp-playback.studio/raw/jxf4iblf6wlsyor6526t4tcmtmqa/catalyst-vod-com/hls/6d7el73r1y12chxr/index.m3u8";
export default () => {
	return (
		<Player.Root src={getSrc(vodSource)}>
			<Player.Container className="h-full w-full overflow-hidden bg-gray-950">
				<Player.Video title="Live stream" className="h-full w-full" />

				<Player.Controls className="flex items-center justify-center">
					<Player.PlayPauseTrigger className="w-10 h-10 hover:scale-105 flex-shrink-0">
						<Player.PlayingIndicator asChild matcher={false}>
							<PlayIcon className="w-full h-full" />
						</Player.PlayingIndicator>
						<Player.PlayingIndicator asChild>
							<PauseIcon className="w-full h-full" />
						</Player.PlayingIndicator>
					</Player.PlayPauseTrigger>
				</Player.Controls>
			</Player.Container>
		</Player.Root>
	);
};
