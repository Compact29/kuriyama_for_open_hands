# Figma React Project Generator

This project was generated from `/home/edem2/proga/andrew_robust_variant/figma_fighter/react_project_generator/figma_trees/kuriyama/figma-node-tree.objects-full.json`.

## What it does

- reads a Figma node-tree JSON export
- converts nodes into standalone JSX markup
- generates responsive CSS from Figma bounds and layout metadata
- connects detected fonts through local assets first and Google Fonts as a fallback
- copies exported images from `extracted-images` or a provided image directory

## Run the generator

```bash
/home/edem2/proga/andrew_robust_variant/.venv/bin/python   /home/edem2/proga/andrew_robust_variant/figma_fighter/react_project_generator/generate_react_project.py   /home/edem2/proga/andrew_robust_variant/figma_fighter/react_project_generator/figma_trees/kuriyama/figma-node-tree.objects-full.json   /home/edem2/proga/andrew_robust_variant/figma_fighter/generated_projects/kuriyama-react
```

Optional real image assets:

```bash
/home/edem2/proga/andrew_robust_variant/.venv/bin/python   /home/edem2/proga/andrew_robust_variant/figma_fighter/react_project_generator/generate_react_project.py   /home/edem2/proga/andrew_robust_variant/figma_fighter/react_project_generator/figma_trees/kuriyama/figma-node-tree.objects-full.json   /home/edem2/proga/andrew_robust_variant/figma_fighter/generated_projects/kuriyama-react   --image-dir /path/to/exported/images
```

Optional LLM fallback for nodes or effects that the deterministic generator cannot model well:

```bash
export FIGMA_FIGHTER_LLM_API_KEY=your_api_key
export FIGMA_FIGHTER_LLM_MODEL=gpt-4.1
# Optional for compatible proxies or alternative providers
export FIGMA_FIGHTER_LLM_BASE_URL=https://api.openai.com/v1/chat/completions

/home/edem2/proga/andrew_robust_variant/.venv/bin/python   /home/edem2/proga/andrew_robust_variant/figma_fighter/react_project_generator/generate_react_project.py   /home/edem2/proga/andrew_robust_variant/figma_fighter/react_project_generator/figma_trees/kuriyama/figma-node-tree.objects-full.json   /home/edem2/proga/andrew_robust_variant/figma_fighter/generated_projects/kuriyama-react   --enable-llm-fallback
```

## Start the generated app

```bash
npm install
npm run dev
```

## Notes

- the generated app does not import the source Figma JSON at runtime
- `src/generated/GeneratedScene.jsx` contains the emitted element tree
- `src/generated/generated.css` contains node-specific CSS classes
- absolute Figma bounds are converted to parent-relative percentages or scaled flex sizing
- self-hosted fonts and copied images are recorded in `generation-report.json`
- vectors and some advanced Figma features are still approximated as styled blocks
- with `--enable-llm-fallback`, candidate nodes can be augmented with extra JSX/CSS from an OpenAI-compatible model
- `generation-report.json` records fallback candidates, successful LLM augmentations, and request errors
