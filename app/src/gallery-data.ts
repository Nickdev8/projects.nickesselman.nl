export type ProjectLink = {
	label: string;
	href: string;
};

export type ProjectCard = {
	title: string;
	status: string;
	track: string;
	summary: string;
	stack: string[];
	links: ProjectLink[];
};

export const projects: ProjectCard[] = [
	{
		title: 'PartyVR',
		status: 'Active prototype',
		track: 'VR chaos',
		summary:
			'Room-scale party game platform with server authority, spectator screens, and short LAN rounds built to be loud, funny, and readable.',
		stack: ['Godot', 'OpenXR', 'LAN multiplayer', 'Spectator mode'],
		links: [{ label: 'Repo', href: 'https://github.com/Nickdev8/PartyVR' }]
	},
	{
		title: 'F#CK DOOMSCROLLING',
		status: 'Working app',
		track: 'Phone defense',
		summary:
			'Android app that watches for Reels, Spotlight, and TikTok through accessibility hooks and kicks you out before the endless scroll wins.',
		stack: ['Kotlin', 'Android', 'Accessibility', 'Behavior tooling'],
		links: [{ label: 'Repo', href: 'https://github.com/Nickdev8/F-CKDOOMSCROLLING' }]
	},
	{
		title: 'LedScreen',
		status: 'PCB ready',
		track: 'Hardware',
		summary:
			'Custom RP2040 board for driving chains of LED panels, streaming animations, and pushing xLights-style installs past the usual hobby scale.',
		stack: ['KiCad', 'RP2040', 'Arduino', 'PCB design'],
		links: [
			{ label: 'Repo', href: 'https://github.com/Nickdev8/LedScreen' },
			{ label: 'BOM', href: 'https://cdn.nickesselman.nl/ledpanel/ibom.html' }
		]
	},
	{
		title: 'Blipstorm',
		status: 'Playable demo',
		track: 'Game build',
		summary:
			'Island defense prototype where your bots do the fighting, birds stay annoying, and Godot experiments turn into a real web-playable build.',
		stack: ['Godot 4', 'Aseprite', 'Web export', 'Prototype systems'],
		links: [
			{ label: 'Live', href: 'https://nickdev8.github.io/' },
			{ label: 'Repo', href: 'https://github.com/Nickdev8/islandblimp' }
		]
	},
	{
		title: 'PAO',
		status: 'In progress',
		track: 'Party game',
		summary:
			'Real-world betrayal game where eliminations happen by snapping a selfie with your target hidden in the background.',
		stack: ['Expo', 'Mobile', 'Social design', 'Hack Club'],
		links: [{ label: 'Repo', href: 'https://github.com/AleksanderGPL/pao' }]
	},
	{
		title: 'Hackpad',
		status: 'Built and soldered',
		track: 'Micro board',
		summary:
			'Custom 4x4 macropad with my own PCB, case, firmware, and a fast hardware sprint from layout to real switches.',
		stack: ['KiCad', 'RP2040', 'Firmware', '3D case'],
		links: [{ label: 'Repo', href: 'https://github.com/Nickdev8/macropad' }]
	},
	{
		title: 'TryTerminal',
		status: 'Demo tool',
		track: 'Web tool',
		summary:
			'Browser terminal for safely demoing a selected set of CLI tools without handing someone the keys to a real shell.',
		stack: ['Node', 'Web app', 'CLI sandbox', 'Hack Club'],
		links: [{ label: 'Repo', href: 'https://github.com/Nickdev8/TryTerminal' }]
	},
	{
		title: 'Monkey Swing',
		status: 'First shipped game',
		track: 'Origin story',
		summary:
			'My early Unity and C# game where repeated faceplants finally taught me how to finish and ship a small thing.',
		stack: ['Unity', 'C#', 'Itch.io', '2D game'],
		links: [{ label: 'Play', href: 'https://nikkcc.itch.io/ms' }]
	}
];
