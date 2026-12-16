<script lang="ts">
    import type { Snippet } from 'svelte';
    import { afterNavigate } from '$app/navigation';

    interface Props {
        children: Snippet;
    }

    const { children }: Props = $props();

    let isOpen = $state(false);
    let toggle: HTMLButtonElement;
    let menu: HTMLDivElement;

    afterNavigate(() => {
        isOpen = false;
    });

    function closeOnEscape(event: KeyboardEvent) {
        if (event.key === 'Escape')
            isOpen = false;
    }

    function closeOnClickOutside(event: PointerEvent) {
        const target = event.target as Node;

        if (isOpen && !toggle.contains(target) && !menu.contains(target))
            isOpen = false;
    }
</script>

<svelte:window onkeydown={closeOnEscape} onpointerdown={closeOnClickOutside} />

<button
    bind:this={toggle}
    class="menu-toggle"
    class:open={isOpen}
    title="Menu"
    onclick={() => isOpen = !isOpen}
>
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
        {#if isOpen}
            <path d="M6 6l12 12M18 6L6 18" />
        {:else}
            <path d="M4 6h16M4 12h16M4 18h16" />
        {/if}
    </svg>
</button>

<div bind:this={menu} class="menu" class:open={isOpen}>
    {@render children()}
</div>

<style>
    .menu-toggle {
        display: none;
    }

    .menu {
        display: contents;
    }

    @media (max-width: 900px) {
        .menu-toggle {
            display: flex;
            align-items: center;
            justify-content: center;
            flex-shrink: 0;
            width: 44px;
            height: 44px;
            padding: 8px;
            box-sizing: border-box;
            background: none;
            border: none;
            border-radius: 10px;
            color: var(--color-text);
            cursor: pointer;
        }

        .menu-toggle.open {
            background-color: var(--color-framehover);
        }

        .menu-toggle svg {
            width: 100%;
            height: 100%;
        }

        .menu {
            display: none;
            position: absolute;
            top: 100%;
            left: 0;
            right: 0;
            z-index: 10;
            flex-direction: column;
            gap: 0.75rem;
            padding: 1rem;
            background-color: var(--color-header);
            border-top: var(--color-border) solid 1px;
            box-shadow: 0 4px 5px rgba(0, 0, 0, 0.5);
        }

        .menu.open {
            display: flex;
        }
    }
</style>
