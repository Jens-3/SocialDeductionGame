export const englishTutorial = {
	title: "Run Your First Game",
	language: "English",
	contentsLabel: "Contents",
	introduction:
		"This tutorial guides you through game preparation and the most important features during a game. You can close it at any time and reopen it later. The app helps you moderate the game; the rules that apply depend on your rule set.",
	chapters: [
		{
			id: "preparation",
			title: "1. Prepare the Game",
			sections: [
				{
					id: "setup",
					title: "1.1 Choose a Rule Set or Template",
					paragraphs: [
						"Open “New Game”. You can start with a rule set or a saved template.",
					],
					bullets: [
						{
							label: "Rule Set",
							text: "Choose the rule set and set the number of players.",
						},
						{
							label: "Template",
							text: "Use a previously prepared game setup. The number of players is already set, and the roles have already been assigned.",
						},
					],
					closingParagraph:
						"If you like, give the game a name and tap “Prepare Game”. If you want to continue an existing game instead, open “Load Game” and select the appropriate saved game.",
				},
				{
					id: "distribution",
					title: "1.2 Choose and Assign Roles",
					paragraphs: [
						"When starting a new game from a rule set, decide which roles will be included and assign them to the players. With a template, the role assignments have already been prepared.",
						"Before starting, check that the names, seats, and roles match your group. When showing roles, make sure each player sees only the information intended for them.",
					],
				},
			],
		},
		{
			id: "moderation",
			title: "2. Moderate the Game",
			sections: [
				{
					id: "screen",
					title: "2.1 Get to Know the Game Screen",
					paragraphs: [
						"At the top is the header with the back arrow ‹, the game name, and the controls. On narrow screens, you can show or hide the game name using the small expand arrow. In the seating-circle view, the lock lets you enable or disable rearranging the seats.",
						"The current phase appears above the **play area**. Once the game starts, the day or night number appears there too. Use “Show player overview” to open the table with full player names. Use “Show seating circle” to switch back.",
						"In the center, players appear either in the seating circle at their numbered seats or as entries in the player overview. Tap a player to select them. You can use − and + to zoom the seating circle out or in.",
						"Below the play area are the **game-flow buttons**. During setup, these are “Show Roles”, “Night List”, and “Next”. Later, “Back” replaces “Show Roles” and takes you to the previous game phase; “Next” takes you to the next phase.",
						"At the bottom is the **details panel**. Here you can edit the selected player's name, roles, life status, and statuses. When you open “Night List”, the night list appears instead. Use the full-screen icon in the details panel to expand it, then return to the split view.",
						"Open the expandable game menu using the three dots ⋯ at the top right. Among other things, you'll find save options, role assignment, settings, and this tutorial there.",
						"To return to the home screen, use the arrow ‹ at the top left of the header. If there are unsaved changes, you'll first be asked whether to save them. Don't confuse this arrow with “Back” below the play area: that button controls the game flow.",
					],
				},
				{
					id: "setup-players",
					title: "2.2 Assign Player Names and Roles During Setup",
					paragraphs: [
						"Start by staying in the Setup phase. Select a seat in the seating circle or a player in the player overview. If the night list is open, close it using “Night List” to see the player details again.",
						"Enter the name under “Player Name” in the details panel. Then tap outside the field or press Enter to apply the change. Repeat this for the other players.",
						"Select the appropriate role in the “Actual role” field. Your selection is applied immediately. When assigning a role for the first time, the shown role and night role are set accordingly. Roles that were previously set to different values may be preserved, so check those fields as well.",
						"If roles have already been assigned, review the existing assignments. You can reopen role assignment via the three dots ⋯ and “Assign Roles Randomly”. Pay attention to the confirmation prompt about overwriting previously assigned roles.",
						"To show each player their role, tap “Show Roles” below the play area during setup. The display initially shows the player's name and seat without revealing their role. Position the device so only that player can read the screen.",
						"Tap the large display area to reveal the displayed role. Tap it again to hide the role. Only then do “Back” and “Next” become visible. Tap “Next” to move to the next player, whose role is initially hidden as well.",
						"Repeat revealing and hiding the role for every player. After the last player, “Next” returns you to the game screen. The roles shown are the configured displayed roles, which may differ from the actual roles. Check the assignments before passing the device to someone else.",
					],
				},
				{
					id: "night-list",
					title: "2.3 Use the Night List",
					paragraphs: [
						"Open “Night List” to go through the role actions that take place at night. The first night may follow a different sequence from later nights. Use the list for the current night as your guide.",
						"Call on the players one by one and carry out their actions according to your rule set. If the app provides controls for an action, select the action and, if applicable, a target player.",
						"Check your selection before tapping “Execute”. Then pay attention to the app's feedback and verify the resulting game state.",
					],
				},
				{
					id: "phases",
					title: "2.4 Switch Between Night and Day",
					paragraphs: [
						"Once all planned night actions are complete, move on to the Day phase. During the day, you moderate the discussion and the next steps required by your rule set. Record any changes affecting players in the app.",
						"Then move on to the next night. Before each phase change, check that all planned actions are complete and that life states and statuses are up to date. Keep an eye on the displayed phase and night number.",
					],
				},
				{
					id: "roles",
					title: "2.5 Understand the Role Fields",
					paragraphs: [],
					bullets: [
						{
							label: "Shown role",
							text: "These are the roles shown to the player during setup. If you show them only one role, they will usually assume it is their actual role. Depending on your rule set, you can also show them multiple roles.",
						},
						{
							label: "Actual role",
							text: "This is the role the player actually has, whether or not they know it. It also determines which night actions you can perform for this player in the app.",
						},
						{
							label: "Night role",
							text: "Using the order defined in the rule set, this determines the player's position in the night list and therefore when you call on them. The available actions still depend on their actual role.",
						},
						{
							label: "Claimed role",
							text: "Here you can record the role the player publicly claims to have. This field is optional and affects neither the night sequence nor the available actions in the app. The significance of public claims during the game depends on your rule set.",
						},
					],
					closingParagraph:
						"Example: A player is supposed to believe they are role A but actually has role B. Set role A as their shown role and role B as their actual role. If they should be called on at role A's position to maintain this belief, also select role A as their night role. The night actions available in the app still come from role B. If the player publicly claims to have role C, you can also record it as their claimed role. After making changes, check the other role fields as well.",
				},
				{
					id: "statuses",
					title: "2.6 Manage Life State and Statuses",
					paragraphs: [
						"Life state records whether a player is alive or dead. Additional statuses describe special conditions or effects from your rule set.",
						"Select the relevant player and open the “Statuses” section to assign or edit a status. Check the selected status, its duration, and any note that has been added.",
						"Use “From night” and “Until night” to set the period during which the status applies. Check the night numbers you entered if an effect should only last temporarily.",
						"The gameplay effects of a status depend on your rule set. After an action, check whether you need to make any further changes as the moderator.",
					],
				},
			],
		},
		{
			id: "saving",
			title: "3. Save Your Game",
			sections: [
				{
					id: "save",
					title: "Save and Continue Later",
					paragraphs: [
						"You can find the save options in the expandable game menu. Be sure to save if you want to pause the game and resume it later using “Load Game”.",
						"A distinctive game name makes it easier to find the right saved game. You can also reopen this tutorial at any time from the game menu.",
					],
				},
			],
		},
		{
			id: "custom-rule-set",
			title: "4. Create Your Own Rule Set",
			sections: [
				{
					id: "create-rule-set",
					title: "4.1 Create a Rule Set",
					paragraphs: [
						"On the home screen, open “Manage Scenarios” and select “Create”. Give your rule set a distinctive name.",
						"If you want to build on an existing rule set, you can duplicate it using its additional actions and then edit the copy.",
					],
				},
				{
					id: "define-teams-statuses",
					title: "4.2 Define Teams and Statuses",
					paragraphs: [
						"In the “Teams” section, create the groups you want to assign your roles to. Use easily distinguishable names and, if needed, colors.",
						"In the “Statuses” section, define the statuses that can be assigned during a game. Set the default duration in nights. A value of 0 means the duration is unlimited.",
						"It's best to create any required statuses before defining role abilities so that you can select them there directly.",
					],
				},
				{
					id: "define-roles",
					title: "4.3 Create Roles and Abilities",
					paragraphs: [
						"Add your roles in the “Roles” section and assign them to the appropriate teams. Check which roles should be unique.",
						"Set the action order for the first night and for nights from the second night onward. Consider which roles need to act before others.",
						"Under ‘Active abilities’, specify whether a role can kill or revive. In the separate ‘Can apply statuses’ section, select the statuses it can apply. Choose only abilities and statuses that match your rule set.",
						"A color and role icon can make roles easier to distinguish. Check the icon preview in the editor.",
					],
				},
				{
					id: "check-rule-set",
					title: "4.4 Save and Test",
					paragraphs: [
						"Save your changes using the editor's save options. Check whether you want to update the rule set you're editing or save a new copy.",
						"Then create a test game with your rule set under “New Game”. Check the role assignments, the night list for the first night and a later night, and the available actions and statuses.",
						"You'll need to moderate any special rules that can't be represented using the available fields yourself. Creating a rule set doesn't replace a shared understanding of the game's rules.",
					],
				},
			],
		},
	],
};
