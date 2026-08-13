<script lang="ts">
	import { goto } from "$app/navigation";
	import { page } from "$app/state";
	import { auth } from "$lib/auth.svelte";
	import {
		Header,
		HeaderAction,
		HeaderNav,
		HeaderNavItem,
		SideNav,
		SideNavItems,
		SideNavLink,
		SideNavMenu,
		SideNavMenuItem,
		SideNavDivider,
		Content,
	} from "carbon-components-svelte";
	import UserIcon from "carbon-components-svelte/src/icons/User.svelte";

	let { children } = $props();
	const session = auth();

	function isActive(path: string) {
		return page.url.pathname === path || page.url.pathname.startsWith(path + "/");
	}

	async function handleLogout() {
		await session.logout();
		await goto("/login");
	}
</script>

<Header companyName="SIMON-JP" platformName="Perwakilan BPKP Sulteng">
	<svelte:fragment slot="skipToContent">
		<a href="#main-content">Skip to content</a>
	</svelte:fragment>
	<HeaderNav>
		<HeaderNavItem href="/dashboard">Dashboard</HeaderNavItem>
	</HeaderNav>
	<HeaderAction icon={UserIcon} iconDescription="Keluar" on:click={handleLogout} />
</Header>

<SideNav ariaLabel="Navigasi utama">
	<SideNavItems>
		<SideNavLink href="/dashboard" text="Dashboard" isSelected={isActive("/dashboard")} />
		{#if session.isAdmin}
			<SideNavLink
				href="/dashboard-admin"
				text="Dashboard Admin"
				isSelected={isActive("/dashboard-admin")}
			/>
		{/if}

		{#if session.isAdmin}
			<SideNavDivider />
			<SideNavLink href="/pegawai" text="Pegawai" isSelected={isActive("/pegawai")} />
		{/if}

		<SideNavDivider />
		<SideNavMenu text="Kartu Kontrol" expanded>
			<SideNavMenuItem href="/diklat" text="Diklat" isSelected={isActive("/diklat")} />
			<SideNavMenuItem href="/ppm" text="PPM" isSelected={isActive("/ppm")} />
			<SideNavMenuItem href="/materi-ppm" text="Materi PPM" isSelected={isActive("/materi-ppm")} />
		</SideNavMenu>

		<SideNavMenu text="Pengembangan" expanded>
			<SideNavMenuItem href="/seminar" text="Seminar" isSelected={isActive("/seminar")} />
			<SideNavMenuItem href="/webinar" text="Webinar" isSelected={isActive("/webinar")} />
			<SideNavMenuItem href="/lc" text="LC" isSelected={isActive("/lc")} />
		</SideNavMenu>

		<SideNavMenu text="Lainnya" expanded>
			<SideNavMenuItem
				href="/belajar-mandiri"
				text="Belajar Mandiri"
				isSelected={isActive("/belajar-mandiri")}
			/>
			<SideNavMenuItem href="/mentoring" text="Mentoring" isSelected={isActive("/mentoring")} />
			<SideNavMenuItem href="/coaching" text="Coaching" isSelected={isActive("/coaching")} />
			<SideNavMenuItem href="/workshop" text="Workshop" isSelected={isActive("/workshop")} />
		</SideNavMenu>

		<SideNavDivider />
		<SideNavLink href="/profil" text="Profil" isSelected={isActive("/profil")} />
	</SideNavItems>
</SideNav>

<Content id="main-content">
	<div class="content-pad">
		{@render children()}
	</div>
</Content>

<style>
	:global(.content-pad) {
		padding: 1.5rem;
	}
</style>
