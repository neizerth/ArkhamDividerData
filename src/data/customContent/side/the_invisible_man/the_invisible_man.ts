import { createCustomContent } from "@/components/custom/createCustomContent";

export default createCustomContent({
	dir: __dirname,
	story: {
		code: "the_invisible_man",
		type: "side_story",
		name: "The Invisible Man",
		is_size_supported: true,
		custom_content: {
			creators: [
				{
					name: "The Beard",
				},
			],
			download_links: [
				{
					language: "en",
					links: [
						{
							link: "https://mysteriouschanting.wordpress.com/2023/10/01/the-invisible-man/",
						},
					],
				},
			],
		},
	},
	encounterSets: [
		{
			code: "the_invisible_man",
			name: "The Invisible Man",
			size: 54,
			types: [
				{ type: "agenda", size: 1 },
				{ type: "act", size: 6 },
				{ type: "location", size: 7 },
				{ type: "enemy", size: 9 },
				{ type: "story", size: 10 },
				{ type: "treachery", size: 19 },
				{ type: "asset", size: 2 },
			],
		},
	],
	icons: [
		{
			icon: "the_invisible_man",
			width: 1024,
			height: 1024,
		},
	],
});
