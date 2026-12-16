<script lang="ts">
    import Logo from './header/Logo.svelte';
    import MobileMenu from './header/MobileMenu.svelte';
    import SearchBar from './header/SearchBar.svelte';
    import ThemeToggle from './header/ThemeToggle.svelte';
    import UserMenu from './header/UserMenu.svelte';

    interface Props {
        username?: string;
        appName: string;
    }

    const { username, appName }: Props = $props();
</script>

<header class="top_bar">
    <Logo {appName} />
    <MobileMenu>
        <SearchBar />
        <div class="container-right">
            <ThemeToggle />
            <UserMenu {username} />
        </div>
    </MobileMenu>
</header>

<style>
    .top_bar {
        position: relative;
        box-sizing: border-box;
        width: 100%;
        background-color: var(--color-header);
        min-height: 75px;
        display: flex;
        flex-direction: row;
        justify-content: space-between;
        align-items: center;
        gap: 0.5rem;
        box-shadow: 0 2px 5px rgba(0, 0, 0, 0.5);
        padding: 0 1rem;
    }

    .container-right {
        display: flex;
        align-items: center;
        gap: 1rem;
        min-width: 0;
    }

    @media (max-width: 900px) {
        .top_bar {
            min-height: 64px;
            padding: 0 0.75rem;
        }

        .container-right {
            justify-content: space-between;
        }
    }
</style>
