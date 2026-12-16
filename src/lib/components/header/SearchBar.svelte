<script lang="ts">
    let searchOrg = $state('');
</script>

<div class="search_container">
    <input type="text" placeholder="Search organizations..." bind:value={searchOrg} />
    <button onclick={() => console.log(searchOrg)}>
        Search
    </button>
</div>

<style>
    .search_container {
        display: flex;
        align-items: center;
        flex: 0 1 35%;
        min-width: 0;
        border-radius: 15px;
        overflow: hidden;
    }

    .search_container input {
        flex: 1;
        min-width: 0;
        border: var(--color-border) solid 0.5px;
        outline: none;
        padding: 12px;
        border-radius: 15px 0 0 15px;
        background-color: transparent;
        color: var(--color-text);
    }

    .search_container button {
        padding: 12px;
        border-radius: 0 15px 15px 0;
        background-color: var(--color-headerbutton);
        color: var(--color-text);
        cursor: pointer;
        border: var(--color-border) solid 0.5px;
        transition: background-color 0.2s ease;
    }

    .search_container button:hover {
        background-color: var(--color-framehover);
    }

    @media (max-width: 900px) {
        .search_container {
            flex: none;
        }

        .search_container input {
            font-size: 16px;
        }
    }
</style>
